# iOS / Apple HIG — case notes

Case directory: `ui-style-atlas/cases/ios/`. Fictional product “Tempo Music” built with real iOS-style components; no Apple assets, logo, SF Symbols or copy are reused. Covers are CSS gradients.

## Reference check (2026-12-24)

- https://developer.apple.com/design/human-interface-guidelines/lists-and-tables — screenshot `refs/apple-hig-lists.png`. Shows the grouped table pattern: “Grouped Table View Header / Table Row 1–3 / Grouped Table View Footer”, a rounded inset card with hairline row separators and a trailing chevron on every row; the page text confirms iOS Settings is a hierarchy of lists.
- https://developer.apple.com/design/human-interface-guidelines/settings — screenshot `refs/apple-hig-settings.png`. Confirms page structure of the system Settings app (grouped navigation, blue links, bold heading, compact body type).
- https://support.apple.com/guide/iphone/change-settings-iph0f0b7b4c7/ios — screenshot `refs/apple-support-iphone-settings.png`. Real iPhone screens: “9:41” status bar with Dynamic Island, signal / Wi‑Fi / battery, large bold titles, blue action links and rounded white buttons.
- https://www.apple.com/ios/ and https://www.apple.com/apple-music/ — screenshots `refs/apple-ios.png`, `refs/apple-music.png`. Marketing pages (dark), useful only for device framing and status bar; not used as the UI style baseline.

Observed style traits carried into the page: grouped inset lists on `#F2F2F7` with white 10px-radius cards; section headers/footers in 13px gray; inset hairline separators starting at the text edge; trailing chevrons; 34pt bold large titles with tight tracking that collapse into a 44pt translucent bar; blue `#007AFF` for actions only; green `#34C759` switches (51×31); 50px list rows and 44pt+ hit areas; blurred translucent tab bar / mini player instead of shadows; rounded colored icon tiles.

## Themes (light + dark)

- `html[data-theme="light|dark"]` is the single source of truth. An inline script in `<head>` reads
  `localStorage.atlas-theme:ios` first and otherwise falls back to `prefers-color-scheme: dark`; the
  moon/sun button with `data-theme-toggle` in the header flips it and writes the same key.
- Light is the primary palette and stays the iOS light system look (`#F2F2F7` grouped background,
  white inset cards, `#007AFF` accent). Every colour role is now a variable in `:root`; the dark block
  redefines the same variables under `html[data-theme="dark"]`, and the Framework7 variables
  (`--f7-theme-color`, `--f7-list-bg-color`, `--f7-page-bg-color`, `--f7-toggle-active-color`, …)
  point at those variables, so the same CSS rules render both themes.
- Dark derivation, checked against the live HIG Dark Mode page on 2026-12-24
  (`https://developer.apple.com/design/human-interface-guidelines/dark-mode`, screenshot
  `refs/apple-hig-dark-mode.png` in dark scheme): the page renders `systemBackground` black
  (`rgb(0,0,0)` body), white label text (`rgb(245,245,247)`) and secondary label at `rgb(134,134,139)`.
  The dark block mirrors iOS system colours: `--bg #000000`, `--surface #1C1C1E`
  (secondarySystemBackground), `--surface-2 #2C2C2E` (tertiary), `--text #FFFFFF`, `--muted`
  `rgba(235,235,245,.6)`, separators `rgba(84,84,88,.6)`, grouped link blue `#0A84FF` (dark
  systemBlue), switch green `#30D158` (dark systemGreen), destructive `#FF453A`; translucent bars
  become dark blur (`rgba(18,18,20,.78)` header, `rgba(24,24,26,.92)` tab bar, `rgba(44,44,46,.86)`
  mini player) and the Now Playing sheet flips to the dark sheet/card surfaces with a white play
  button. Phone hardware frame, cover art, icon tiles and the blue/green brand tints stay identical
  in both themes, as they do on a real iPhone.
- Light reference check: the existing HIG / Support screenshots above (`refs/apple-hig*.png`,
  `refs/apple-support-iphone-settings.png`, `refs/apple-ios.png`, `refs/apple-music.png`).
- State check in Chromium: computed body background `rgb(242,242,247)` → `rgb(0,0,0)`, inset list
  `rgb(255,255,255)` → `rgb(28,28,30)`; toggle writes `atlas-theme:ios` and survives a reload.

## Libraries and assets (all vendored locally)

- **Framework7 8.3.4** (iOS theme, CSS + JS) — downloaded from jsDelivr:
  `https://cdn.jsdelivr.net/npm/framework7@8.3.4/framework7-bundle.min.css` and `…/framework7-bundle.min.js` → `vendor/framework7/`. Initialised as `new Framework7({ el: '#app-root', theme: 'ios', router: false })`; it supplies the theme class, list/inset styling, toggle styling/behaviour, safe-area/translucency classes and icon font integration.
- **Framework7 Icons 5.0.5** — `https://cdn.jsdelivr.net/npm/framework7-icons@5.0.5/css/framework7-icons.css` plus `fonts/Framework7Icons-Regular.woff2|woff|ttf` → `vendor/framework7-icons/`. 77 `f7-icons` references in the page (no hand-written SVG icons, not even for the status bar).
- **Inter 5.2.5 (OFL)** Latin woff2, weights 400/500/600/700 — `https://cdn.jsdelivr.net/npm/@fontsource/inter@5.2.5/files/inter-latin-*-normal.woff2` → `vendor/inter/`, declared as the fallback after `-apple-system, SF Pro Text` for the SF-like metrics on Linux.

All references are relative paths, so the page works offline via `file://`.

## Page structure

1. Sticky translucent site header (blur + hairline): Tempo brand mark, case label, anchor links, blue pill CTA.
2. Hero: eyebrow, H1 `iOS / Apple HIG`, lead paragraph, 4 feature rows with rounded icon tiles, token chips (`#007AFF`, `#34C759`, `#F2F2F7`, `10–14px`, `SF Pro`), CTA links.
3. Two iPhone frames (375×812, Dynamic Island, status bar, home indicator), scaled by CSS variable (0.84 on 1440, native-ish 0.92 at 390):
   - **Tempo Music**: 4 tabs (Home / Library / Search / Radio) via Framework7 tabs, large titles, horizontal cover rail, grouped song + playlist lists, search with empty state, blurred mini player with progress, blurred tab bar, Now Playing bottom sheet (scrubber, transport, shuffle/repeat, output row).
   - **Settings**: account row, three inset list groups (network, notifications/focus, general) with colored glyph tiles and value labels, green switches, dynamic group footer/summary note.
4. “四个关键细节” section: 4 cards with CSS mini-demos of grouped list, large-title collapse, toggles, translucent bar; implementation-stack chips.
5. Footer with reference links.

Interactive behaviour (all real, not static mock-ups): tab switching updates the small nav title and resets scroll; track rows/covers play the selected track; play/pause with a 1-second progress timer and auto-advance; next/prev; mini player opens the Now Playing sheet (close button, backdrop, Esc); seek slider; search filters the song list, shows an empty state and a clear button; Airplane mode disables the hotspot switch and updates Wi‑Fi/cellular values; Personal hotspot updates the summary; large-title → small translucent nav title on scroll in both phones.

## Verification

Chromium 159.0.8154.58 headless, `file://`, `--virtual-time-budget=6000`:

- `preview.png` — 1440×900, light (primary theme); two phones, grouped lists, green toggle, blue accent and tokens all render as intended (visually checked with image review).
- `preview-light.png` — 1440×900, light (same screen as `preview.png`).
- `preview-dark.png` — 1440×900, dark: black grouped background, `#1C1C1E` inset cards, dark accent/green.
- `preview-390.png` — 390×844, light; phones stack at 345px width and are centered. The old
  `mobile-390.png` name is retired.
- Programmatic overflow checks in Chromium (iframe harness): viewport 1440 → scrollWidth 1440; 390 → 390; 320 → 320; `overflow-x` false at all three.
- Network/console via Chrome DevTools: 9 local requests, all HTTP 200 (HTML, 2 CSS, 1 JS, icon woff2, 4 Inter woff2); no console errors or warnings; no external requests at runtime.
- Theme run in Chromium: `prefers-color-scheme` light/dark gives `data-theme=light/dark`; the header
  toggle flips it, writes `atlas-theme:ios`, and the choice survives reload.
- Interaction run in Chrome: tab links switch `tab-active`; selecting a track sets the title, play icon and state; next/prev changes track; mini player opens/closes the sheet; search “glass” → 1 result, unknown query → empty state; Airplane mode → Wi‑Fi shows “已关闭”, hotspot disabled, summary updated; scroll past 18px adds `is-scrolled` and shows the 44px translucent nav bar (opacity 1).
- Framework7 runtime confirmed: `<html class="ios ios-translucent-bars ios-translucent-modals …">`; enabled toggle computed background is `rgb(52, 199, 89)`.

- Native list refactor and row-centering fix (2026-12-25): the lists now use Framework7's own structure
  `<div class="list list-strong inset phone-list list-dividers-ios"><ul>…</ul></div>` with the F7 variables
  (`--f7-list-item-*`) carrying the typography, row height and hairline colour instead of hand-written
  `.phone-list` layout CSS. Single-line rows are `.item-inner > .item-title + .item-after`; two-line rows
  put `.item-title + .item-subtitle` in a `.item-title-row` using the bundled F7 classes
  `flex-direction-column align-items-flex-start` so `.item-inner` stays F7's native
  `justify-content:space-between; align-items:center` flex row. That keeps trailing chevrons, switches and
  durations vertically centred on the whole row (measured row center == trailing center), gives the 16px
  right inset from F7's `.item-inner` padding, and lets F7's `list-dividers-ios` draw the hairline at the
  bottom of each row across the full card width (last row omitted by F7).
- Small-title scrolled state: `.nav-small` now spans `top:0` to 98px (`padding-top:54px`) so its
  `--chrome-bg` blur backs the status-bar area as well; the title stays centred in the 44px band below the
  status bar, `.device.is-scrolled .status-bar{background:transparent}` lets that blur show through, and no
  unblurred strip remains above the bar when scrolled. All four preview screenshots were regenerated and
  the 1440→390 widths re-checked for overflow; interactions (tabs, search, play, toggles, theme toggle)
  still pass in Chromium, and a synthetic long title truncates without pushing `.item-after` off the row.

Remaining notes: SF Pro itself is not redistributable, so Linux screenshots fall back to Inter; the exact glyph shapes of SF Symbols are therefore replaced by Framework7 Icons, which is the expected trade-off of this stack. The real iPhone frames are CSS chrome (not device screenshots).
