# UI Style Atlas — `editorial` (Editorial / Magazine Grid)

## Reference research (viewed, not assumed)

Evidence screenshots: `refs/ref-aeon.png`, `refs/ref-theverge.png` (1440×900 captures, 2026-12-24).

| URL | What was checked | Observed editorial language |
| --- | --- | --- |
| https://aeon.co/ | Page HTML + `_next/static/immutable/chunks/*.css` fetched with curl; headless Chromium screenshot at 1440×900 | Centred serif wordmark; hairline nav row with letter-spaced uppercase labels; full-bleed black-and-white/desaturated photo hero with large serif headline over it; 3-column card row below; off-white text areas |
| https://aeon.co/essays/how-whole-brain-models-map-our-turbulent-consciousness | Full-page headless screenshots (1440×3200), body-crop inspected; essay HTML fetched | Asymmetric grid with an author-bio rail on the left and a narrower reading column; first paragraph opens with a floated drop cap (`I`); monospace/letter-spaced figure captions and photo credits; B&W archival photography; links underlined; small-caps metadata above the article |
| https://www.theverge.com/ | HTML fetched, headless screenshot at 1440×900 | Masthead centred over a ruled navigation bar; hairline-vertical split between hero column and a timestamped “Latest” rail; heavy display type against text lists — used as a secondary check of the ruled-grid/rail pattern (the Verge's sans display was not copied) |
| https://www.nytimes.com/, https://medium.com/ | HTTP checks | Both returned 403 to curl/headless in this environment, so they were **not** used as visual evidence. |

The implementation borrows only the visual language described in the data (`#F7F3E8` newsprint, `#191510` ink, `#9A2C1C` accent, 0px radius, 1px rules, large serif display, multi-column justified text, drop cap, all-small-caps metadata, B&W imagery, asymmetric 12-column grid). No logos, headlines or copy were reused.

## Themes — light (default) and dark (2026-12-24)

- **Contract** — `<html lang="en" data-theme="light">`, an inline `<head>` script resolves the theme before first paint (stored `atlas-theme:editorial` in `localStorage`, else `prefers-color-scheme: dark`), and the masthead nav carries the visible `[data-theme-toggle]` button (icon + `Dark` / `Light` label, `aria-label` switches between “Switch to dark theme” / “Switch to light theme”). CSS selects the dark palette only through `html[data-theme="dark"]`; no bare `prefers-color-scheme` rules.
- **One token set** — `--paper-rgb / --ink-rgb / --muted-rgb / --accent-rgb` (plus `--paper`, `--ink`, `--muted`, `--accent`, `--line`) are defined in `:root` for light and re-declared in `html[data-theme="dark"]`. The Tailwind config maps `paper`, `ink`, `muted`, `accent` to `rgb(var(--…-rgb) / <alpha-value>)`, so every existing utility (`text-ink/80`, `bg-paper`, `border-ink/10`, `text-paper/60`…) follows the theme without duplicated rules. `--line`, `--paper-glow`, `--image-mat`, `--image-filter`, `--scrim`, `--band-placeholder` are the remaining role tokens used by the CSS.
- **How the dark palette was derived** — light is newsprint (warm off-white paper `#F7F3E8`, near-black ink `#191510`, terracotta accent `#9A2C1C`). Dark flips the paper/ink relationship while keeping the warm paper hue: base `#14110C` (rgb 20 17 12), text `#EEE6D6` (rgb 238 230 214), secondary text `#ABA08D`, accent lifted to `#E0795C` (rgb 224 121 92) so red ink stays legible against the dark stock, hairlines `rgba(238,230,214,0.24)`, top paper glow reduced to 7% opacity, grayscale imagery dimmed with `brightness(0.8)`, backdrop scrim darkened to `rgba(0,0,0,0.66)`. The serif hierarchy (Playfair Display display / Source Serif 4 body / IBM Plex Mono metadata), 1px rules, drop cap, columns and pull quote are unchanged. Contrast checked numerically: ink/paper 15.2:1, muted/paper 7.3:1, accent/paper 6.3:1 (light: muted 5.4:1, accent 6.9:1).
- **Dark reference checked** — https://www.theverge.com/ (fetched 2026-12-24): the page ships `vergeLight` / `vergeDark` body themes chosen from `localStorage` key `verge-theme` or `prefers-color-scheme: dark`; the fetched CSS chunk `/_next/static/chunks/3xnjox-w0ycv_.css` defines `._1nfixzc0` (vergeDark) with base `#131313`, text `#fff`/`#e9e9e9`, muted `#949494` and a brightened accent `#3cffd0`, plus white-alpha overlays for glass/dark surfaces. That confirmed the pattern used here: near-black warm base, light text, brighter accent, same type system. https://aeon.co/ was checked again and ships no dark theme (no `prefers-color-scheme` in the served HTML), so the light palette remains the only aeon-derived one.

## Libraries (vendored, no build step)

- **Tailwind CSS v3.4.16** — `vendor/tailwindcss.js` (Play CDN runtime, downloaded from `https://cdn.tailwindcss.com/3.4.16`). Configured inline with the style tokens and font stacks.
- **Lucide icons v0.468.0 (UMD)** — `vendor/lucide.min.js` (from `https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js`). All UI icons come from Lucide (`menu`, `bookmark`, `minus`, `plus`, `share-2`, `arrow-right`, `x`, `copy`, `mail`); the only hand-written SVG is the favicon brand mark.
- **Fontsource via jsDelivr, stored in `vendor/`**
  - `playfair-display-latin-wght-normal.woff2`, `playfair-display-latin-wght-italic.woff2` — display serif (Playfair Display variable).
  - `source-serif-4-latin-wght-normal.woff2`, `source-serif-4-latin-wght-italic.woff2` — body serif (Source Serif 4 variable).
  - `ibm-plex-mono-400.woff2`, `ibm-plex-mono-500.woff2` — metadata, kickers, captions, rules-adjacent labels.
- **Images** — `assets/*.jpg`, grayscale photos downloaded from `https://picsum.photos/seed/longmargin-*/…?grayscale` (hero, fig2, card1–card4, portrait) and `https://picsum.photos/id/64/400/400?grayscale` (author). Re-encoded to local files so the page is offline-capable.

The site is a single `index.html`; open it from disk (`file://`). Every asset URL is relative. There is no framework, bundler, or server required.

## Page structure

A fictional independent quarterly, **The Long Margin — The Archive Issue (Vol. XI, No. 4, Winter 2026)**:

1. **Utility strip** — dateline, “Independent since 2014 · Dublin & Lisbon”, Newsletter/Subscribe.
2. **Masthead** — centred two-sided meta (issue/price) around the Playfair wordmark.
3. **Primary nav** — text links separated by hairlines; Saved counter; Subscribe; collapsible mobile menu.
4. **Feature** — kicker (“Feature / Reportage · 18 min read”), huge serif headline with italic accent word, deck, byline, B&W hero with monospace `FIG. 1` caption. Then a ruled reading toolbar.
5. **Reading canvas** — asymmetric 12-col grid: 2-col author bio + in-feature TOC + credits / 7-col feature body / 3-col issue-at-a-glance + Most read + newsletter box. Body: 2-column justified text, ::first-letter drop cap, 1px column rule, pull quote spanning both columns, `FIG. 2` with caption, `afterword` subscription note.
6. **From the issue** — six-piece index with category chips; asymmetric lead card (2 cols), four standard cards, and a full-width horizontal Interview card.
7. **Elsewhere in the archive** — three related pieces with 96px thumbs.
8. **The Sunday Margin** — ink band with serif headline and validated email capture.
9. **Footer** — brand/ISSN, section links, masthead names, subscription price, colophon.
10. **Share dialog + toast** — native `<dialog>` and an `aria-live` toast.

## Interactions (all vanilla JS, no dependencies)

- Category filter chips (All / Essays / Reportage / Criticism / Interviews) with live count and a reflowed tidy grid; nav/footer section links apply the same filter then jump to the index.
- Display mode toggle: **Broadsheet** (2 CSS columns) ↔ **Single column**; single-column mode is constrained to a 38rem measure.
- Text size A− / A+ (85%–125%, 5% steps) using a CSS custom property.
- Bookmark buttons on the feature + all six cards; count in the nav; persisted in `localStorage` with a try/catch fallback.
- Share dialog with copy-link (Clipboard API, `execCommand` fallback), Escape/backdrop close.
- Newsletter form with inline validation + success message.
- Mobile menu toggle, closes on navigation.
- In-feature TOC with IntersectionObserver active-section highlighting.
- Preview links show a toast noting the full piece runs in Issue XI.4.

## Verification (Chromium 159 headless, file://)

- Screenshots (regenerated 2026-12-24 with the shared `shot.mjs` tool at `file://`): `preview.png` (1440×900, light — the primary/default theme, same as `preview-light.png`), `preview-light.png` (1440×900, light), `preview-dark.png` (1440×900, dark), `preview-390.png` (390×844, light).
- Responsive: `scrollWidth === innerWidth` at 1440, 1280, 1024, 768, 390 and 360. The 768px pass originally overflowed to 814px (unbreakable footer email + a too-narrow 3-column archive grid); fixed by `overflow-wrap: anywhere` on `.smallcaps` and moving the archive grid to `md:grid-cols-2 lg:grid-cols-3`. 0 console errors in light and dark at every tested width.
- Theme: head resolver sets `data-theme` from `prefers-color-scheme` (light → `light`, dark → `dark`), the masthead toggle flips it, and the choice survives a reload via `localStorage["atlas-theme:editorial"]`. Dark body background differs from light (`rgb(20, 17, 12)` vs `rgb(247, 243, 232)`), and every token-based surface follows the dark block.
- 1440: H1 = 84.96px Playfair; body = Source Serif 4; all five `document.fonts.check` tests true.
- 390: menu opens, filter link closes it and leaves only article-6 visible; feature column count 1; body switches to left-aligned below 640px; the theme toggle stays in the masthead nav row beside Saved.
- Resources: every response is HTTP 200/`file://` OK; 12 images decoded (`naturalWidth > 0`); 18 Lucide SVGs rendered, 0 unrendered `i[data-lucide]`; no failed requests, no page exceptions. Only console output is the expected Tailwind Play CDN production warning.
- Interactions measured in CDP: Essays filter → 3 visible cards, Reportage → 1; mode toggle 2 ↔ 1 columns; A+ twice → `--reader-scale: 1.1` / “110%”; save → `aria-pressed="true"`, count `1` + toast; share dialog open/close; newsletter invalid/valid messages; preview toast.
- **Known limits**: `cases/editorial/refs/` holds fresh 1440×900 captures of aeon.co and theverge.com (2026-12-24) alongside the original observations; the dark palette was checked against the Verge token block and numerically, not against a saved dark reference screenshot.

## Files

- `index.html` — single page (inline Tailwind config, `<style>`, JS; head theme resolver; light/dark token blocks).
- `notes.md` — this file.
- `preview.png`, `preview-light.png`, `preview-dark.png`, `preview-390.png` — fixed-name screenshots described above.
- `assets/`, `vendor/` — photos and vendored libraries/fonts (offline).
