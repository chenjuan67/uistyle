# UI Style Atlas — `editorial` (Editorial / Magazine Grid)

## Reference research (viewed, not assumed)

| URL | What was checked | Observed editorial language |
| --- | --- | --- |
| https://aeon.co/ | Page HTML + `_next/static/immutable/chunks/*.css` fetched with curl; headless Chromium screenshot at 1440×900 | Centred serif wordmark; hairline nav row with letter-spaced uppercase labels; full-bleed black-and-white/desaturated photo hero with large serif headline over it; 3-column card row below; off-white text areas |
| https://aeon.co/essays/how-whole-brain-models-map-our-turbulent-consciousness | Full-page headless screenshots (1440×3200), body-crop inspected; essay HTML fetched | Asymmetric grid with an author-bio rail on the left and a narrower reading column; first paragraph opens with a floated drop cap (`I`); monospace/letter-spaced figure captions and photo credits; B&W archival photography; links underlined; small-caps metadata above the article |
| https://www.theverge.com/ | HTML fetched, headless screenshot at 1440×900 | Masthead centred over a ruled navigation bar; hairline-vertical split between hero column and a timestamped “Latest” rail; heavy display type against text lists — used as a secondary check of the ruled-grid/rail pattern (the Verge's sans display was not copied) |
| https://www.nytimes.com/, https://medium.com/ | HTTP checks | Both returned 403 to curl/headless in this environment, so they were **not** used as visual evidence. |

The implementation borrows only the visual language described in the data (`#F7F3E8` newsprint, `#191510` ink, `#9A2C1C` accent, 0px radius, 1px rules, large serif display, multi-column justified text, drop cap, all-small-caps metadata, B&W imagery, asymmetric 12-column grid). No logos, headlines or copy were reused.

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

- `preview.png` — 1440×900 viewport screenshot of the loaded page (rendered fonts + images). Also captured full-page 1440×5941 and 390×11471 renders for layout review.
- 1440: `scrollWidth === innerWidth === 1440`; zero elements overflow the viewport. H1 = 84.96px Playfair; body = Source Serif 4; all five `document.fonts.check` tests true.
- 390: `scrollWidth === innerWidth === 390`; zero overflow; menu opens, filter link closes it and leaves only article-6 visible; feature column count 1; body switches to left-aligned below 640px.
- Resources: every response is HTTP 200/`file://` OK; 12 images decoded (`naturalWidth > 0`); 18 Lucide SVGs rendered, 0 unrendered `i[data-lucide]`; no failed requests, no page exceptions. Only console output is the expected Tailwind Play CDN production warning.
- Interactions measured in CDP: Essays filter → 3 visible cards, Reportage → 1; mode toggle 2 ↔ 1 columns; A+ twice → `--reader-scale: 1.1` / “110%”; save → `aria-pressed="true"`, count `1` + toast; share dialog open/close; newsletter invalid/valid messages; preview toast.
- Reference screenshots and working copies were kept in `/tmp` only; this directory contains the deliverable.
