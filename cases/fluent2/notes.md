# fluent2 — Microsoft Fluent 2 case ("Lumen Settings")

A fictional desktop settings app (Lumen OS, "Lumen Book 14") built as a Fluent 2 / Windows 11
Settings-style page. Product names, copy, and account data are invented; no Microsoft branding,
logo, or copy is reused. Light is the primary look shown on the atlas card; the page now ships the
Fluent 2 dark theme with the same structure.

## Reference check (actually viewed)

Screenshots captured by headless Chromium into `refs/`:

| Source | Date checked | Capture | Observed / reused |
| --- | --- | --- | --- |
| https://fluent2.microsoft.design/ | 2026-12-24 | `refs/ref-fluent2.png` (light) | Fluent 2 type scale, spacing, neutral layers, restrained accent, card shapes. |
| https://fluent2.microsoft.design/ in dark scheme | 2026-12-24 | `refs/ref-fluent2-dark.png` | Page switches to `data-theme="dark"`: near-black neutral background (`rgb(31,31,31)`), dark elevated cards (~`#2b2b2b`), white foreground, muted grey secondary text, dark theme toggle in the header. Confirms the dark theme is a neutral-layer swap, not an inverted or saturated look. |
| https://fluent2.microsoft.design/material | 2026-12-24 | `refs/ref-fluent2-material.png` | Mica / Acrylic depth model (blurred, wallpaper-tinted backdrop; one low-opacity content layer). |
| Fluent 2 docs: [typography](https://fluent2.microsoft.design/typography), [Material](https://fluent2.microsoft.design/material), [Mica](https://learn.microsoft.com/en-us/windows/apps/design/style/mica), [Acrylic](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic), [Materials in Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials) | 2026-12-24 | Docs read | Type ramp, materials, layering; dark theme keeps the same materials with darker neutral layers. |

Observed and reused as style language:

- **Type**: Segoe UI Variable; 14/20 body, 12/16 captions, 600 weight for 20/28 section titles and the
  28/36 page title; near-black `#1B1B1B` headings, grey secondary text. Selawik (OFL) stands in for
  Segoe UI on Linux.
- **Color (light)**: neutral white/`#F3F3F3` layers, hairline `rgba(0,0,0,.07)` borders, restrained
  accent `#0067C0` only on selection, switches, sliders, focus. The marketing site's pink brand accent
  was deliberately not reused (it is brand, not app chrome).
- **Material / depth**: Mica as the window backdrop (blurred, wallpaper-tinted, one low-opacity
  content layer on top), Acrylic only for transient surfaces (quick-settings flyout; small-screen
  nav drawer). One soft border + small spread shadow per layer; no heavy elevation.
- **Shape & spacing**: 4px controls, 8px cards and window, 36px nav rows with a 3px accent pill on
  the selected row, 1px dividers, 16px card gaps.
- **Layout**: title bar with search, left category rail, breadcrumb + 28px title + lede, stacked
  cards with label/description rows and the control right-aligned, quiet right summary panel.
- **Interaction**: switches, sliders, selects, segmented radios, hover/selected fills, a 2px accent
  focus ring, 160–280 ms ease-out transitions.
- **Dark theme**: neutral layers taken from Fluent 2 dark tokens — background `#292929`, elevated
  layers `#2b2b2b`/`#333333`/`#3d3d3d`, foreground `#ffffff` / `#d6d6d6` / `#adadad`, borders
  `#666666`/`#8a8a8a`, compound brand `#479ef5` (hover `#62abf5`, pressed `#2886de`), brand text
  `#479ef5`. Foreground on bright accent surfaces uses near-black `#0b1a2a` (Windows 11 dark accent
  controls), so switch thumbs and active quick-setting tiles stay readable. The wallpaper, Mica
  window, sidebar, content, cards, flyout, inspector and scrollbars each get a dark role value.

## Themes (added 2026-12-24)

- **Contract**: `<html data-theme="light|dark">` is the single source of truth. The `<head>` inline
  script resolves it before paint: `localStorage["atlas-theme:fluent2"]` first, else
  `matchMedia('(prefers-color-scheme: dark)')`. A visible icon button in the title bar carries
  `data-theme-toggle` (moon in light, sun in dark) with an updating `aria-label`
  (`Switch to dark theme` / `Switch to light theme`); clicking it flips the theme and stores the
  choice, which survives reload.
- **One token set, two palettes**: light and dark are two blocks of the same CSS variables (`:root`
  and `html[data-theme="dark"]`): `--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--border`,
  `--win-*` (Mica window materials), `--sidebar-bg`, `--content-bg`, `--card-bg`, `--flyout-bg`,
  `--drawer-bg`, `--preview-glow`, `--hover-*`, `--scroll-thumb`, `--pill-*`, `--monitor-*`, etc.
  Component rules reference only those variables; no rule is duplicated per theme. The wallpaper's
  four gradients and their dark variants use the same `--w*` roles.
- **Fluent component tokens**: `@fluentui/web-components` sets its design tokens on each
  component's `:host`, so a value inherited from `body` does not reach them (checked computed values
  in the browser: the switch still resolved `--accent-fill-rest: #036ac4`). The page therefore
  declares the accent mapping on the component elements themselves
  (`fluent-switch, fluent-slider, fluent-select, fluent-option, fluent-text-field, fluent-radio,
  fluent-radio-group, fluent-button`); host-level declarations win over `:host` and inherit into
  shadow DOM. For dark mode the same selector list carries the neutral fill / stroke / foreground
  roles (`--neutral-fill-*`, `--neutral-stroke-*`, `--neutral-foreground-*`) and the Fluent 2 dark
  accent values. Verified by reading computed styles and the captured dark state.
- **Screenshots**: `preview.png` / `preview-light.png` — 1440×900 light (primary); `preview-dark.png`
  — 1440×900 dark; `preview-390.png` — 390×844 light mobile. `refs/` also holds light/dark states:
  `state-quick.png` (light Acrylic flyout), `state-quick-dark.png` (dark flyout), plus the existing
  `state-personalization.png`, `state-sound.png`, `state-bluetooth.png`, `state-mobile-quick.png`,
  `state-mobile-nav.png`.

## Page structure (`index.html`, no build step)

- Fixed wallpaper layer (4 switchable gradients) behind a Mica-style app window.
- Title bar: app mark, `fluent-text-field` search, theme toggle, quick-settings button, decorative
  caption buttons.
- Left sidebar: profile, expandable System group, 11 top-level categories / 14 leaf pages, build
  footer; off-canvas drawer on narrow screens.
- Display pane: live monitor preview card, Brightness & color card (slider + 2 switches),
  Scale & layout card (2 selects), Multiple displays card (radio group); right summary panel with
  live values.
- Sound and Personalization panes; 11 data-driven panes (Bluetooth, Network, Apps, Accounts,
  Time & language, Gaming, Accessibility, Privacy & security, Power & battery, Storage, Update).
- Quick settings Acrylic flyout: four toggle tiles + synced brightness slider.

Interactions: brightness (main + flyout, live preview filter), night light (switch ↔ tile ↔
summary), HDR, scale/resolution (preview zoom, caption, summary), multiple-display mode, category
switching (14 panes), settings search filtering the nav, sidebar group collapse, mobile drawer,
wallpaper choice (re-tints the Mica window live), window material (Mica / Mica Alt / Acrylic /
Solid), transparency toggle, output-device radios, volume, update "check" flow, Esc/outside-click
flyout close, theme toggle.

## Libraries

- **@fluentui/web-components 2.6.1** (MIT) — Fluent 2 Web Components.
  - `vendor/fluent-web-components.min.js` — the original ESM bundle (375 KB), kept as the source.
  - `vendor/fluent-web-components.iife.js` (455 KB) — the same 2.6.1 bundle re-bundled to a classic
    IIFE with `bun build ./vendor/fluent-web-components.min.js --format=iife
    --global-name=FluentUI`, because Chromium blocks ES-module imports from `file://` and a CDN
    import would need a network. Loading the IIFE registers all `fluent-*` elements on load (verified
    in headless Chromium: `fluent-switch`, `fluent-slider`, `fluent-select`, `fluent-option`,
    `fluent-text-field`, `fluent-radio`, `fluent-radio-group`, `fluent-button` are all defined).
  - The page loads the IIFE with a classic `<script src>` and makes **no network request at runtime**
    (verified: 0 remote requests from `file://`). This replaces the earlier `file://` → jsDelivr
    fallback, which also caused a race where a fast click landed before the async import registered
    the components.
- **Phosphor Icons 2.1.1** (MIT) — regular webfont, vendored at `vendor/phosphor/regular/`
  (CSS + WOFF2). All icons are `<i class="ph ph-…">`; no hand-written SVG icons.
- **@fontsource/selawik 5.2.1** (OFL-1.1) — Selawik 400/600/700 WOFF2 at `vendor/fonts/`, first
  local fallback in the Segoe UI Variable stack.
- Fluent token overrides: the page maps `--accent-fill-*`, `--accent-foreground-*`,
  `--focus-stroke-outer` and `--body-font` to its theme tokens. They are declared on the component
  elements themselves (not only `body`), because the components register defaults on `:host` via
  adopted stylesheets; see the Themes section. Only overrides that differ from the defaults are
  listed. Dark mode adds the neutral role overrides.

## Styling fixes (2026-12-24)

- Display pane around 1260–1420 px and 980–1150 px: the 236px slider control squeezed
  `.row-main` to 0–30 px, wrapping "Brightness" one character per line and stretching the
  preview card. `.row` now wraps (`flex-wrap: wrap`), `.row-main` uses `flex: 1 1 140px`, and
  `.row-control` has `margin-left: auto` so the control drops below the label when it does not fit.
- Sound / Multiple displays radio groups: the host-level `gap` never reached the slotted radios
  (`gap: 0`), so the rows touched. Spacing is now set on `fluent-radio-group::part(positioning-region)`
  (`gap: 8px`).
- Update pane footer: `.card-foot` had overwritten `.card` horizontal padding to 0, leaving the
  hint and button flush against the card border. The rule is now `.card.card-foot` with
  `padding: 10px 18px 12px` (14px sides at ≤560 px).
- Fluent controls now resolve the page accent `#0067C0` (light) / `#479ef5` (dark) and the
  Selawik-inclusive font stack instead of the library defaults (`#036ac4`, sans-serif) — verified
  on the component hosts, not just on `body`.
- Theme layer: every hard-coded surface/colour in the CSS was moved to a `:root` /
  `html[data-theme="dark"]` variable pair; the title bar gained the theme toggle; the wallpaper,
  Mica material variants, sidebar/content/inspector/cards, flyout, drawer, tiles, pills, preview
  glow, monitor bezel and scrollbars all have dark values.

## Acceptance (headless Chromium, `file://` and a local HTTP server)

- `node /tmp/atlas-tools/verify.mjs fluent2` → `ok fluent2` (all widths 1440/1280/1024/768/390/360
  without horizontal overflow, 0 console errors, theme contract and required screenshots).
- 1440×900 → `preview.png` / `preview-light.png`: layout renders as designed, content fits without
  scrolling (`#content` scrollHeight 796 = clientHeight 796); document scrollWidth 1440 = viewport;
  app-window and content horizontal overflow 0; 16 Fluent switches upgraded.
- 390×844 → `preview-390.png`: document scrollWidth 390, content overflow 0; stacked cards,
  full-width selects/sliders, icon-only title bar, drawer at ≤980px; theme toggle remains visible.
- 1440×900 dark → `preview-dark.png`: dark Mica window, dark wallpaper, dark cards, white text,
  Fluent switches/sliders/selects/radios in dark tokens, `state-quick-dark.png` (dark Acrylic flyout).
- Theme contract: `prefers-color-scheme` light/dark selects `data-theme`; the title-bar toggle flips
  it, stores `atlas-theme:fluent2`, and the value survives a reload; light/dark body backgrounds
  differ; 0 remote requests and 0 console errors.
- Scripted self-test (injected into a temporary copy, then removed): brightness → `20%` + preview var
  `0.62`, night light on via real switch click → summary `On` + flyout tile on, HDR on, scale `100%`
  + preview scale `0.78`, resolution `1920 × 1200`, mode `Duplicate`, flyout open/Esc close, flyout
  tile ↔ main switch sync, brightness sync between both sliders, search `battery` → only
  "Power & battery" visible, empty-state for no match, nav → Sound / Personalization / Update panes,
  wallpaper `dusk`, material `acrylic`, transparency toggle, update flow → `Up to date`.
  Result: all values as expected, `errors: []`.
- Post-theme smoke test: quick-settings flyout opens; search `battery` leaves only
  `Power & battery`; clicking the Night light switch sets `checked`; theme toggle flips to dark;
  `errors: []`.
- Resources: `file://` run — no failed loads, no remote requests, fonts loaded (`Selawik`,
  `Phosphor-regular`); `http://127.0.0.1` run — `/index.html`, the vendored Fluent bundle, Phosphor
  CSS/WOFF2 and Selawik 400/600 all 200; the page issues no other requests (favicon is a `data:` URI).
- 1366×768: vertical scroll inside the content area (scrollHeight 723 vs clientHeight 664) as
  designed; horizontal overflow 0.
- Responsive re-check after the styling fixes (Chromium, 1440/1366/1310/1280/1200/1024/1000/980/
  768/600/390): no horizontal overflow, `.row-main` never collapses, radio rows keep 8 px gaps,
  footer padding stays 18 px; 1280×800 brightness row now wraps its slider below the label
  (`row-main` width 249 px instead of 0). Interaction self-test passes.

Known limits: Mica/translucency is simulated with CSS `backdrop-filter` gradients (no wallpaper
sampling API); `backdrop-filter` rendering differs in headless capture, so flyout/drawer surfaces
use a high-opacity fallback colour. The dark palette is derived from the Fluent 2 dark reference
captured on 2026-12-24 and the documented dark neutral tokens; persistence of user settings is not
stored across reloads (only the theme choice is).

## 可调分栏（2026-12-25）

桌面分栏可调：设置侧边栏（`--sidebar-w`，200px–35%）与右侧摘要栏（`--inspector-w`，220px–35%）；摘要栏只在 `data-pane="display"` 显示时出现分隔条，≤1260px 不显示摘要栏、≤980px 侧栏变抽屉时隐藏。持久化键 `atlas-split:fluent2`。
