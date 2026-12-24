# fluent2 — Microsoft Fluent 2 case ("Lumen Settings")

A fictional desktop settings app (Lumen OS, "Lumen Book 14") built as a Fluent 2 / Windows 11
Settings-style page. Product names, copy, and account data are invented; no Microsoft branding,
logo, or copy is reused.

## Reference check (actually viewed)

Screenshots captured by headless Chromium into `refs/`:

- <https://fluent2.microsoft.design/> — `refs/ref-fluent2.png`
- <https://fluent2.microsoft.design/material> — `refs/ref-fluent2-material.png`
- Docs read: [Fluent 2 typography](https://fluent2.microsoft.design/typography), [Material](https://fluent2.microsoft.design/material),
  [Mica material](https://learn.microsoft.com/en-us/windows/apps/design/style/mica), [Acrylic](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic),
  [Materials used in Windows apps](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials).

Observed and reused as style language:

- **Type**: Segoe UI Variable; 14/20 body, 12/16 captions, 600 weight for 20/28 section titles and the
  28/36 page title; near-black `#1B1B1B` headings, grey secondary text. Selawik (OFL) stands in for
  Segoe UI on Linux.
- **Color**: neutral white/`#F3F3F3` layers, hairline `rgba(0,0,0,.07)` borders, restrained accent
  `#0067C0` only on selection, switches, sliders, focus. The marketing site's pink brand accent was
  deliberately not reused (it is brand, not app chrome).
- **Material / depth**: Mica as the window backdrop (blurred, wallpaper-tinted, one low-opacity
  content layer on top), Acrylic only for transient surfaces (quick-settings flyout; small-screen
  nav drawer). One soft border + small spread shadow per layer; no heavy elevation.
- **Shape & spacing**: 4px controls, 8px cards and window, 36px nav rows with a 3px accent pill on
  the selected row, 1px dividers, 16px card gaps.
- **Layout**: title bar with search, left category rail, breadcrumb + 28px title + lede, stacked
  cards with label/description rows and the control right-aligned, quiet right summary panel.
- **Interaction**: switches, sliders, selects, segmented radios, hover/selected fills, a 2px accent
  focus ring, 160–280 ms ease-out transitions.

## Page structure (`index.html`, no build step)

- Fixed wallpaper layer (4 switchable gradients) behind a Mica-style app window.
- Title bar: app mark, `fluent-text-field` search, quick-settings button, decorative caption buttons.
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
flyout close.

## Libraries

- **@fluentui/web-components 2.6.1** (MIT) — Fluent 2 Web Components, vendored at
  `vendor/fluent-web-components.min.js` (375 KB ESM bundle). Registered: `fluentButton`,
  `fluentSwitch`, `fluentSlider`, `fluentSelect`, `fluentOption`, `fluentTextField`, `fluentRadio`,
  `fluentRadioGroup`. The page uses a dynamic `import()`: over `http(s)` it loads the local file; when
  opened via `file://` it loads the identical bundle from jsDelivr
  (`https://cdn.jsdelivr.net/npm/@fluentui/web-components@2.6.1/dist/web-components.min.js`), because
  Chromium blocks ES-module imports of `file://` URLs.
- **Phosphor Icons 2.1.1** (MIT) — regular webfont, vendored at `vendor/phosphor/regular/`
  (CSS + WOFF2). All icons are `<i class="ph ph-…">`; no hand-written SVG icons.
- **@fontsource/selawik 5.2.1** (OFL-1.1) — Selawik 400/600/700 WOFF2 at `vendor/fonts/`, first
  local fallback in the Segoe UI Variable stack.
- Accent tokens: `--accent-fill-*`, `--accent-foreground-*`, `--focus-stroke-outer` and
  `--body-font` are declared on `body`. Declaring them on `:root` does not work: the design
  system registers its default tokens on `:root` through adopted stylesheets, which win over
  author stylesheet `:root` rules. Only overrides that differ from the defaults are listed;
  `--neutral-fill-*` is left to the library so selects keep their white fill.

## Styling fixes (2026-12-24)

- Display pane around 1260–1420 px and 980–1150 px: the 236px slider control squeezed
  `.row-main` to 0–30 px, wrapping “Brightness” one character per line and stretching the
  preview card. `.row` now wraps (`flex-wrap: wrap`), `.row-main` uses `flex: 1 1 140px`, and
  `.row-control` has `margin-left: auto` so the control drops below the label when it does not fit.
- Sound / Multiple displays radio groups: the host-level `gap` never reached the slotted radios
  (`gap: 0`), so the rows touched. Spacing is now set on `fluent-radio-group::part(positioning-region)`
  (`gap: 8px`).
- Update pane footer: `.card-foot` had overridden `.card` horizontal padding to 0, leaving the
  hint and button flush against the card border. The rule is now `.card.card-foot` with
  `padding: 10px 18px 12px` (14px sides at ≤560 px).
- Fluent controls now resolve the page accent `#0067C0` and the Selawik-inclusive font stack
  instead of the library defaults (`#036ac4`, sans-serif).

## Acceptance (headless Chromium, `file://` and a local HTTP server)

- 1440×900 → `preview.png`: layout renders as designed, content fits without scrolling
  (`#content` scrollHeight 796 = clientHeight 796); document scrollWidth 1440 = viewport; app-window
  and content horizontal overflow 0; 16 Fluent switches upgraded.
- 390×844 → `preview-390.png` (captured through CDP `Emulation.setDeviceMetricsOverride`, true 390
  CSS px): document scrollWidth 390, content overflow 0; stacked cards, full-width selects/sliders,
  icon-only title bar, drawer at ≤980px.
- Scripted self-test (injected into a temporary copy, then removed): brightness → `20%` + preview var
  `0.62`, night light on via real switch click → summary `On` + flyout tile on, HDR on, scale `100%`
  + preview scale `0.78`, resolution `1920 × 1200`, mode `Duplicate`, flyout open/Esc close, flyout
  tile ↔ main switch sync, brightness sync between both sliders, search `battery` → only
  "Power & battery" visible, empty-state for no match, nav → Sound / Personalization / Update panes,
  wallpaper `dusk`, material `acrylic`, transparency toggle, update flow → `Up to date`.
  Result: all values as expected, `errors: []`.
- Resources: `file://` run — no failed loads, fonts loaded (`Selawik`, `Phosphor-regular`);
  `http://127.0.0.1` run — `/index.html`, `/vendor/fluent-web-components.min.js`,
  `/vendor/phosphor/regular/style.css`, `Phosphor.woff2`, Selawik 400/600 all 200; the page issues no
  other requests (favicon is a `data:` URI).
- 1366×768: vertical scroll inside the content area (scrollHeight 723 vs clientHeight 664) as
  designed; horizontal overflow 0.
- Responsive re-check after the styling fixes (Chromium, 1440/1366/1310/1280/1200/1024/1000/980/
  768/600/390): no horizontal overflow, `.row-main` never collapses, radio rows keep 8 px gaps,
  footer padding stays 18 px; 1280×800 brightness row now wraps its slider below the label
  (`row-main` width 249 px instead of 0). Interaction self-test passes (brightness, night light,
  HDR, scale, resolution, display modes, flyout, search, panes, wallpaper/material, update flow).
- State captures: `refs/state-quick.png` (Acrylic flyout), `refs/state-personalization.png`,
  `refs/state-sound.png`, `refs/state-bluetooth.png` (generic pane), `refs/state-mobile-quick.png`,
  `refs/state-mobile-nav.png`.

Known limits: Mica/translucency is simulated with CSS `backdrop-filter` gradients (no wallpaper
sampling API); `backdrop-filter` rendering differs in headless capture, so flyout/drawer surfaces
use a high-opacity fallback colour. The case is light-mode only, matching the style card.
