# swiss — Büro Raster case study

Style: `swiss` (Swiss Minimalism / International Typographic Style). A fictional Zürich graphic-design practice, built as a one-page portfolio. No brand assets or copy were taken from the references; only the style language is reused.

## References actually checked

Fetched with `curl` and rendered with `/usr/bin/chromium --headless=new` (1440×900); screenshots kept in `refs/`. Re-checked 2026-12-24 for the dark palette.

1. **Poster House — *The Swiss Grid* microsite** — https://swissgrid.posterhouse.org/ (`refs/ref-posterhouse.png`, dark capture `refs/ref-posterhouse-dark.png`)
   - Full-black field, white ultra-bold grotesque masthead over three tightly leaded lines (typeface: Akzidenz-Grotesk via Typekit, `font-family: "akzidenz-grotesk"` in the site CSS).
   - Vertical side labels, hairline controls, near-zero chrome, very large type-to-small-label contrast.
   - Dark-mode evidence: the whole field is `#000`, white type has no surface tint, and the single hue is reserved for tiny marks — reused as the template for the warm-charcoal dark palette (no pure black, cream ink, one red accent).
2. **Kunsthaus Zürich** — https://www.kunsthaus.ch/en/ (`refs/ref-kunsthaus.png`)
   - Black hero band with a white extra-bold uppercase grotesque headline, strict top nav, rectangular (0px-radius) solid/outline buttons, wide margins, strictly monochrome.
3. **Museum für Gestaltung Zürich** — https://museum-gestaltung.ch/en/ (`refs/ref-mkz.png`)
   - Paper-white ground, flush-left stacked wordmark, hairline rule under the header, very large empty areas, black type only. (Its pill buttons were deliberately not copied: the style tokens require 0px radius.)

Resulting style rules applied to this case: 12-column grid with visible column guides in the hero; Inter Tight for display and Inter for text; paper `#F3F1EA`, ink `#111111`, muted `#6E6B64`, one red accent `#E13B23`; 0px radius, no shadows/gradients; flush-left ragged-right text; numbered labels and indexes; hairline rules; asymmetric module spans (7/5, 5/4/3, 4/7).

## Themes

Light is the primary look (`preview.png` = light). A dark palette was added on the same structure and the same semantic token set:

| Role | Light | Dark |
|---|---|---|
| canvas (`--paper-rgb`) | `#F3F1EA` | `#141312` warm charcoal |
| foreground / band (`--ink-rgb`) | `#111111` | `#F2F0E9` cream |
| muted copy (`--muted-rgb`) | `#6E6B64` | `#9C978D` |
| accent (`--accent-rgb`) | `#E13B23` | `#FF5C3D` (lifted for ≥4.5:1 on the dark ground) |
| hairline (`line`) | `rgb(ink / .15)` | `rgb(ink / .15)` (auto-inverts) |
| scrim | `rgb(17 17 17 / .55)` | `rgb(0 0 0 / .7)` |

How the dark palette was derived: the two black-field references (Poster House *The Swiss Grid* full-black field and the Kunsthaus Zürich black hero band, checked 2026-12-24) show that the style's dark polarity is a single high-contrast ground with near-zero chrome and one red hue. Pure `#000`/`#FFF` was softened to warm charcoal `#141312` + cream `#F2F0E9` so the paper warmth survives, and the red was lifted from `#E13B23` to `#FF5C3D` so small red numerals and labels keep readable contrast on charcoal. The paper/ink roles are swapped rather than duplicated, so every existing band (discipline strip, studio note, list-row hover, poster plates) inverts automatically and stays Swiss: 0px radius, hairlines, one accent, no shadows.

Theme contract: `<html data-theme="light|dark">`, a `<head>` script that resolves `localStorage` key `atlas-theme:swiss` first and falls back to `prefers-color-scheme`, a header toggle with `data-theme-toggle`, and the dark palette selected only through `html[data-theme="dark"]`. All Tailwind colour tokens (`paper`, `ink`, `muted`, `accent`, `line`) and the hand-written CSS read `--*-rgb` variables, including the poster hairline grid and the dialog backdrop.

## Libraries (all vendored locally; page runs offline from `file://`)

| Library | Version | Local path | Source |
|---|---|---|---|
| Tailwind CSS (Play CDN build) | 3.4.17 | `vendor/tailwindcss.js` | `https://cdn.tailwindcss.com/3.4.17` |
| Phosphor Icons (Regular) | 2.1.1 | `vendor/phosphor.css`, `vendor/Phosphor.woff2` | `https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/` |
| Inter Tight (variable) | @fontsource-variable | `vendor/inter-tight-latin-wght-normal.woff2` | `https://unpkg.com/@fontsource-variable/inter-tight/` |
| Inter (variable) | @fontsource-variable | `vendor/inter-latin-wght-normal.woff2` | `https://unpkg.com/@fontsource-variable/inter/` |

All icons are Phosphor classes (`ph ph-arrow-up-right`, `ph ph-list`, `ph ph-squares-four`, `ph ph-x`, `ph ph-arrow-down`, `ph ph-arrow-right`, `ph ph-arrow-up`); no hand-written SVG icons. The only inline SVG is the red-square favicon data URI. No network request is needed at runtime.

## Page structure

1. Utility strip (practice name, Zürich coordinates, EST. 2014) and sticky header (wordmark with red square, primary nav, "Start a project" button, mobile menu button).
2. **Hero** — 12 visible column guides, meta labels, "Clarity is a discipline." in Inter Tight at `clamp(3.3rem, 11.4vw, 11.25rem)` with a red period, right-column intro copy, hairline + "Selected work" cue.
3. Black discipline band (01 Identity / 02 Editorial / 03 Exhibition / 04 Wayfinding).
4. **01 / Selected work** — filter chips with counts, grid/list view buttons, six project cards on asymmetric 12-column spans. Each project has a CSS-composed typographic poster plate (black/paper/red only) with title, discipline, year.
5. **02 / Index** — six hairline table rows (number, title, year, client, discipline) that invert on hover.
6. **03 / Practice** — studio statement, two columns of copy, four large statistics (one red).
7. Black studio-note section — oversized quote with "agreement" in red.
8. **04 / Contact** — "Start a project.", email link, address/telephone/new business/hours columns.
9. Footer — meta links, credit line, full-width giant wordmark.
10. Native `<dialog>` project sheet (populated from a JS data object).

## Interactions

- **Theme toggle** in the header flips light/dark, swaps the moon/sun glyph, updates `aria-label`/`aria-pressed` and the `theme-color` meta, and persists to `localStorage` (`atlas-theme:swiss`).
- **Discipline filter** (`All`, `Identity`, `Editorial`, `Exhibition`, `Wayfinding`, `Campaign`) hides non-matching cards and updates "Showing nn / 06" plus `aria-pressed`.
- **Grid / list view toggle** (`#view-grid`, `#view-list`): list mode hides poster plates and turns cards into hairline rows; works together with the filter.
- **Project detail dialog**: every card and index row opens a native modal with category, title, client, year, scope and note; closes via button, Esc, or backdrop.
- **Mobile menu**: full-screen overlay under 768px, locks body scroll, closes on link click or Esc.
- Hover: project titles turn red, index rows invert to ink/paper.

## Verification

- `preview.png` — 1440×900 primary (light) first screen, regenerated with
  `node /tmp/atlas-tools/shot.mjs swiss cases/swiss/preview.png --width=1440 --height=900 --scheme=light`.
- `preview-light.png` / `preview-dark.png` — the same screen in each theme (both generated with `shot.mjs` and inspected; the dark render keeps cream type, warm charcoal ground, red accent and the inverted `bg-ink` bands readable).
- `preview-390.png` — 390×844 light first screen (mobile menu button and theme toggle fit in the header).
- 390×844 (`refs/state-390.png`), 768×1024 and the 1440×7200 / 768×3800 / 390×6800 full-page renders were inspected by cropping; 1024×768 was checked for overflow only. No clipped labels or overlapping type after switching poster lettering to container-query units (42cqw, 38cqw, 44cqw, 23cqw, 40cqw, 26cqw, 34cqw).
- chromedriver 159 + Chromium 159 checks:
  - Fonts loaded: Inter `true`, Inter Tight `true`, Phosphor `true`.
  - No horizontal overflow at 1440 / 1280 / 1024 / 768 / 390 / 360: `documentElement.scrollWidth <= innerWidth` in every case.
  - Filter: `editorial` → 2 visible, count `02`; `identity` → 1 visible, count `01`; filter + list mode combined → 2 visible, 4 hidden, `is-list`.
  - List view: `#projects` computed `display:flex`, poster `display:none`, toggle `aria-pressed` updated.
  - Dialog opened from card/index: `open=true`, title "Werk No. 12"/"Design Week 2023", client and category populated; closed again.
  - Mobile menu: opens with `aria-expanded=true` and body `overflow:hidden`; closes, body returns to normal.
- Theme checks (shared verifier, `node /tmp/atlas-tools/verify.mjs swiss`): `prefers-color-scheme` light/dark resolves `data-theme` accordingly, the palette differs, `[data-theme-toggle]` flips the attribute and the choice survives a reload; result `ok swiss`.
- Network log: no request ≥ 400 and no `Network.loadingFailed`; browser console severe entries: none.
- Only local files are referenced (`vendor/tailwindcss.js`, `vendor/phosphor.css`, the two woff2 fonts); the page contains no external `http(s)` resource URLs.
- Not verified: physical mobile devices / Safari / Firefox; verification was Chromium-headless only.

## Files

- `index.html` — the site (single file, no build step).
- `preview.png` — 1440×900 light first screen (primary theme).
- `preview-light.png` / `preview-dark.png` — 1440×900 first screen per theme.
- `preview-390.png` — 390×844 light first screen.
- `notes.md` — this file.
- `vendor/` — Tailwind Play build, Phosphor CSS/font, Inter & Inter Tight woff2.
- `refs/` — reference-site screenshots (`ref-posterhouse.png`, `ref-posterhouse-dark.png`, `ref-kunsthaus.png`, `ref-mkz.png`), state screenshots for both themes (`state-light-1440.png`, `state-dark-1440.png`), interaction proof (`state-list-1440.png`, `state-dialog-1440.png`, `state-menu-390.png`) and the mobile capture (`state-390.png`).
