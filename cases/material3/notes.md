# material3 — Material 3 / Material You case

Demo product: **Morrow**, a notes app. Open `index.html` directly (file://); everything is local.

## Reference (actually viewed)

- https://m3.material.io/ — Chromium headless screenshot at 1440×900, 2026-12-24. Observed:
  left 96px icon rail with a pill selected indicator (secondaryContainer) and icon + label below;
  hero in a ~28px-radius tonal lavender panel (`primary-container` ≈ #EADDFF) with a very large display
  headline and a full-pill primary button (#6750A4 / white); hierarchy from tonal surfaces, not borders;
  Material Symbols drawn as ligatures; floating pill action bottom-right; Google Sans (reference) → this
  case uses Roboto Flex from the style token instead (OFL).
- https://m3.material.io/components/buttons/overview — fetched to confirm button-family language.

## Libraries (all vendored, no runtime network)

| Piece | Source | Ship |
|---|---|---|
| Material Web 2.5.0 (Apache-2.0) | `@material/web` components: filled/tonal/text buttons, FAB, icon button, chip-set, filter-chip, assist-chip, list, list-item, dialog, outlined text field, switch, icon | bundled with bun to `vendor/material-web.bundle.js` (IIFE, 248 KB) |
| Material Symbols Rounded | Google Fonts CSS2 with `icon_names=` subset (32 icons) | `vendor/fonts/MaterialSymbolsRounded.woff2` (43 KB) |
| Roboto Flex | Google Fonts CSS2 (latin subset) | `vendor/fonts/RobotoFlex-latin.woff2` (85 KB) |
| Material color utilities 0.4.0 | official HCT dynamic color, build time only | `tokens.css`: SchemeTonalSpot `#6750A4` (Violet), SchemeVibrant `#0B57D0` (Ocean), SchemeExpressive `#146C2E` (Garden), SchemeFruitSalad `#8F4C38` (Sunset), each light + dark, full `--md-sys-color-*` set |

`@material/web` 2.5.0 has no navigation rail, bottom navigation, card or snackbar; those (plus the
hero) are custom HTML/CSS using the same M3 tokens — 28px radii, pill indicators, state layers,
emphasized + spring easing. That is the only reason for custom components.

## Structure

- Top app bar: brand, pill search (`md-outlined-text-field`), dynamic-color swatches, dark `md-switch`, avatar.
  Below 980px appearance becomes a palette popover; below 760px the search moves to its own row.
- Navigation: 96px rail on desktop, bottom bar on mobile — Home / Starred / Archive / Trash with pill indicators.
- Hero: tonal panel, date, display headline, "Write a note" (filled) + "Surprise me" (tonal), CSS-only blob/note art.
- Filter chips: All / Work / Ideas / Personal / Travel (`md-chip-set` + `md-filter-chip`, single-select) + Manage labels.
- Notes grid: auto-fill 272px; tonal cards (primary / secondary / tertiary container), label pill, clamped body,
  checklist progress, CSS media strip, timestamp, star + archive/restore. Empty state + Recent activity (`md-list`).
- Extended `md-fab` (desktop) / icon `md-fab` (mobile), snackbar, `md-dialog` new-note form (title, textarea, label chips).

Behaviors: 4 dynamic colors × light/dark (persisted, "Surprise me" randomizes), view tabs, label + text
search with clear/reset, new-note dialog with validation and label select, star toggle, archive with Undo.

## Implementation notes

- Search uses `--md-outlined-text-field-container-shape: 28px` (a 56px field is still a pill). 999px makes the
  component's internal outline padding `999 + 4 = 1003px`, stretching the document horizontally — 28px avoids it.
- `md-dialog` lives in `.dialog-layer` (`position:fixed; inset:0; z-index:80; pointer-events:none`, dialog
  `pointer-events:auto`): the component's own `.scrim` is `z-index:1` in the root stacking context and would
  otherwise sit under the z-index 30/40 top bar and rail (the `<dialog>` itself is top-layer via `showModal()`).

## Verification (Chromium 159 headless, file://, fresh profile)

- `preview.png` 1440×900 and `preview-mobile.png` 390×844 captured with `--virtual-time-budget=8000`, inspected.
- 8/8 local requests HTTP 200, no failures, no console errors/exceptions; Roboto Flex + Material Symbols
  loaded; 14 `md-*` custom elements registered.
- CDP assertions: theme switch changes computed surfaces (violet primary container rgb(233,221,255) →
  ocean rgb(218,226,255)); dark mode body bg rgb(16,19,28); Work chip → 1 note; search "lisbon" → 1 note;
  no match → empty state; new note via real mouse events → 7 notes, Travel, tone tertiary, snackbar
  "Saved to Travel"; star; archive 6 → Undo 7; views Home 6 / Starred 3 / Archive 1 / Trash 1.
- 390px: `scrollWidth == clientWidth` (no horizontal overflow) in default, dialog-open, and after a
  70-char unbreakable title; mobile dialog 289×504 and appearance popover fit inside 390×844.
