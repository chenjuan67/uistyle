# eink — E-Ink / Paper case study

## Reference checked (not from memory)
Evidence screenshots: `refs/ref-tufte-css.png`, `refs/ref-latex-now.png` (captured 2026-12-24).
- https://edwardtufte.github.io/tufte-css/ — fetched the page and `tufte.css`
  (`https://edwardtufte.github.io/tufte-css/tufte.css`), captured a 1440×900 Chromium
  headless screenshot. Observed: warm off-white ground (`#fffff8`), `#111` text, ET Book
  / Palatino serif throughout, ~55% text measure with the right margin reserved for
  small italic-free margin notes, no borders, no shadows, links only underlined (no colour),
  huge italic section heads, epigraph blockquotes, and a small-caps "newthought" opener.
- https://latex.now.sh/ — fetched and screenshotted (1440×900). Observed: centred light
  column, serif headings over a numbered table of contents, drop caps on section openers,
  generous vertical rhythm, colour reserved for links in an otherwise black-on-paper page.
- Readwise Reader / Bear were used as product-direction context only (both reachable; checked
  with `curl` for HTTP 200); neither site's assets or copy were reused. All page copy, names and issues
  are original; the reader-panel numbers in the figure are invented for this fictional
  magazine (the four books in "Sources" are real works cited bibliographically).

## Style language reused
Warm paper `#F6F1E4`, ink `#221E17`, muted `#6A6150`, accent `#8A5A2B`, hairline rules,
5px double rules (1px–3px–1px) under the masthead and above the colophon, small-caps
metadata at 0.68–0.7rem / 0.16–0.22em tracking, italic EB Garamond section heads with
roman section numbers, Literata body at 20.5px / 1.68 with a 55% measure, drop cap,
Tufte margin notes in the right column, thick–thin ledger table (Fig. 1), no gradients,
no shadows, 0px radius, only 120–180ms colour/transform transitions and no decorative motion.

## Libraries (all vendored, no runtime network, all loaded 200)
- **Tufte CSS** (edwardtufte/tufte-css, `gh-pages/tufte.css`) → `vendor/tufte.css`.
  Layer used: two-column article grid (`section > p` at 55%), `.sidenote` /
  `.margin-toggle` margin-note mechanics (float right on desktop, checkbox toggle below
  980px), `.epigraph`, `.newthought`, `figure` / `figcaption` defaults. The bundled
  `et-book` @font-face block was removed from the copy because fonts are served locally
  from `vendor/fonts/`; page CSS overrides Tufte's body layout and adds the shell.
- **EB Garamond 5.2.5** (@fontsource, jsDelivr) → `vendor/fonts/eb-garamond-latin-*.woff2`
  + `vendor/fonts.css` (400 normal/italic, 500 normal/italic, 600 normal) — display, section
  heads, metadata, drop cap, small caps.
- **Literata 5.2.5** (@fontsource, jsDelivr) → `vendor/fonts/literata-latin-*.woff2` +
  `vendor/fonts.css` (400 normal/italic, 500 normal) — body text and margin notes
  (Literata was drawn for long-form on-screen reading).
- **Phosphor Icons Web 2.1.2** regular (@phosphor-icons/web, jsDelivr) → `vendor/phosphor.css`
  + `vendor/Phosphor.woff2`. Only `ph-text-aa`, `ph-bookmark-simple`, `ph-minus`, `ph-plus`,
  `ph-check`, `ph-arrow-up`, `ph-plus` (archive toggles) are used. The CSS `@font-face`
  `src` list was trimmed to the single woff2 so no `.woff/.ttf/.svg` requests 404.
- Source URLs: `https://raw.githubusercontent.com/edwardtufte/tufte-css/gh-pages/tufte.css`,
  `https://cdn.jsdelivr.net/npm/@fontsource/<family>@5.2.5/files/<file>.woff2`,
  `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css` and
  `.../regular/Phosphor.woff2`.

## Page: "The Quiet Folio" — Issue 14, Autumn 2026 (fictional quarterly)
- Fixed top bar (60px, 54px mobile): printer's-mark brand + "The Quiet Folio", issue
  `Vol. IV · No. 14`, live `NN% read`, reading-settings button, Save bookmark button;
  1px progress line on its bottom edge.
- Desktop ≥1240px: fixed left contents rail (five sections, active item marked with an
  accent 2px left rule and filled numerals, progress readout, "Saved to your folio" state).
  Below 1240px the rail is replaced by an inline "In this essay" contents block.
- Essay head: kicker, 2-line EB Garamond h1, italic dek, small-caps byline with diamond
  separators, 5px double rule; epigraph (Francis Bacon, 1601).
- Four sections with `§` roman labels, italic headings, drop cap, newthought openers,
  three Tufte margin notes, a pull quote, and Figure 1 (ledger table of reported reading
  time by surface). Sources list (4 entries), asterism-like fleuron end mark, author bio.
- Further Reading: three `<details>` archive cards (issue no., title, author, excerpt,
  page reference). Colophon: double rule, next issue, back-to-top.
- Paper tones: Paper `#F6F1E4` (token), Warm `#EDE2C8`, Dusk `#1B1915` with bone ink
  `#E8E1D0` (`color-scheme` flipped accordingly). `data-paper` on `<html>` swaps tokens;
  first visit follows `prefers-color-scheme` unless a stored choice exists.

## Interactions (all implemented, verified in Chromium)
1. Reading settings panel: text size stepper (17.5–25px, 6 steps, % readout, ends disabled),
   line height Tight / Regular / Airy (1.50 / 1.68 / 1.88), Paper / Warm / Dusk tones.
   Persisted in `localStorage` (`qf.reader`, wrapped in try/catch for `file://`).
   Closes on outside click, Escape (focus returns to trigger) and re-click; `aria-expanded`.
2. Bookmark: toggles `aria-pressed`, label Save/Saved, status live region, rail note
   "Saved to your folio", persisted as `qf.bookmark`.
3. Contents jump: rail and inline TOC anchors with `scroll-margin-top`; active link and
   `aria-current` track the scroll position; scroll-behavior is smooth unless
   `prefers-reduced-motion`.
4. Reading progress: essay-relative percentage in the top bar text, the 1px bar and the
   rail readout, rAF-throttled on scroll/resize/font load.
5. Margin notes: desktop shows them in the right margin; below 980px the superscript
   labels toggle Tufte's `.margin-toggle` checkboxes to expand each note in place.
6. Further Reading `<details>` cards expand excerpts with a rotating Phosphor plus icon.
7. Top bar settings panel is viewport-clamped on mobile (12px gutters).

## Verification (Chromium 159 headless / DevTools, `file://`)
- `preview.png`: 1440×900, `--virtual-time-budget=6000`, visually inspected — matches the
  Tufte/LaTeX reference language (warm ground, ink type, 55% measure + margin notes, double
  rule, small-caps meta, quiet top bar).
- `preview-390.png`: 390×844 — single column, inline contents, no clipping/overlap, mobile
  top bar shows brand + settings + bookmark only.
- Full-height 1440×9000 and 390×9000 renders inspected in crops: margin notes sit correctly
  in the right margin (note markers no longer orphaned), ledger table, sources, archive
  cards and colophon all render; 390 keeps the table's three key columns (4th column hidden).
- DevTools: console messages = none. Network: 11 requests (document, 3 CSS, 7 woff2), all 200,
  no remote requests.
- Layout checks via script: 1440 → scrollWidth 1440, 1024 → 1024 (rail hidden, inline TOC
  shown, sidenote floats right, no overflow), 390 → 390 with zero overflowing elements
  (excluding the off-canvas skip link); settings panel fits 12–378px at 390.
- Interaction script: settings open/close, size 20.5px→22px & label 107%, leading 1.88,
  tone warm, aria-pressed sync, bookmark pressed/label/rail/status, `#s3` jump scrolled to
  y=3294 with active TOC and 61% progress, Escape closes the panel, mobile checkbox expands
  the sidenote (display block). Dusk tone computed `rgb(27,25,21)` / `rgb(232,225,208)`.

## Limitations
- The page is a local `file://` demo: there is no backend, so bookmark/settings persist only
  per browser profile, and archive cards expand in place instead of linking to other issues.
- Below 980px margin notes are collapsed by default (Tufte's own toggle pattern), so they
  need a tap on the superscript to be read.

## Theme

Single-polarity by design: the paper-and-ink metaphor has no dark variant, so the page ships light
only and offers no light/dark toggle. Screenshots: `preview.png` and `preview-390.png` (light).
