# carbon — IBM Carbon case study

Fictional product page: **Vela Cloud console — "Resource inventory"**. Light (White theme) is the
primary look shown on the atlas card; the page now ships the Carbon Gray 100 (g100) dark theme with
the same structure.

## Reference checked (not from memory)

| Source | Date checked | How verified | Observed / reused |
| --- | --- | --- | --- |
| https://carbondesignsystem.com/ | 2026-12-24 | Fetched HTML and a 1440×900 headless Chromium capture (`refs/ref-carbon.png`) | Carbon docs shell in the White theme; IBM Plex type roles, 2px corners, 8px grid, dense layout. |
| https://carbondesignsystem.com/components/data-table/usage/ | 2026-12-24 | Fetched HTML/CSS + 1440×900 Chromium capture | 48px top header with product title, 20px line icons and text actions; 256px side navigation with a grey selected item plus a 3px blue bar on its left edge; IBM Plex Sans Light (300) display heading; `#0f62fe` actions/links; light-blue pill tags; text tabs with a 2px blue underline; dense information-first layout. |
| https://carbondesignsystem.com/elements/color/tokens/ (Gray 100 selected) | 2026-12-24 | 1440×900 Chromium capture after clicking the **Gray 100** theme button (`refs/ref-carbon-g100.png`) | Official g100 token values: `$background` `#161616`; `$layer-01` `#262626`; `$layer-02` `#393939`; `$layer-hover-01` `#333333`; `$field-01` `#262626`; `$border-subtle-00` `#393939`; `$border-subtle-01` `#525252`; `$text-primary` `#f4f4f4`; `$text-secondary` `#c6c6c6`; `$text-helper` `#a8a8a8`; `$link-primary` `#78a9ff`; `$support-error` `#fa4d56`; `$support-success` `#42be65`; `$support-warning` `#f1c21b`; `$support-info` `#4589ff`; `$focus` `#ffffff`; `$button-primary` stays `#0f62fe` with hover `#0050e6`. |
| https://cloud.ibm.com/ | 2026-12-24 | Product context for the page composition | UI-shell header + side nav + data-table surface, consistent with the Carbon documentation screenshots. |

The Carbon docs site itself does not switch its whole page into a dark mode from
`prefers-color-scheme` (the site's persisted theme changes the shell footer/announcements only), so
the dark palette was taken from the official **Gray 100 token table** above and the vendored
`@carbon/styles` `.cds--g100` block, not from an invented dark mock. The screenshot
`refs/ref-carbon-g100.png` documents the Gray 100 source.

## Themes (added 2026-12-24)

- **Contract**: `<html data-theme="light|dark">` is the single source of truth. An inline `<head>`
  script resolves the theme before first paint: stored value first, else
  `matchMedia('(prefers-color-scheme: dark)')`. The choice is stored under
  `localStorage["atlas-theme:carbon"]`. One visible button in the UI-shell header carries
  `data-theme-toggle` (moon in light, sun in dark; Carbon `asleep`/`light` icons inlined from
  `@carbon/icons` 11.94.0) with an updating `aria-label` (`Switch to dark theme` / `Switch to light
  theme`). Clicking flips the theme and stores the choice; reload keeps it.
- **Carbon theme class**: the same head script sets `class="cds--white"` or `class="cds--g100"` on
  `<html>` from the resolved `data-theme`, so all vendored Carbon components (`cds-header`,
  `cds-side-nav`, `cds-tabs`, `cds-search`, `cds-dropdown`, `cds-button`, `cds-tag`, `cds-pagination`,
  `cds-side-panel`, notifications, checkboxes) switch to g100 tokens without component overrides.
  Our own layer uses `--c-*` CSS variables with the Carbon g100 values:
  `--c-bg:#161616`, `--c-surface:#262626`, `--c-nav-bg:#161616`, `--c-text:#f4f4f4`,
  `--c-muted:#c6c6c6`, `--c-muted-2:#a8a8a8`, `--c-border:#393939`, `--c-blue:#4589ff`,
  `--c-red:#fa4d56`, `--c-green:#42be65`, `--c-batch-bg:#393939`, `--c-track:#525252`,
  `--c-header-fg:#f4f4f4`; the light block keeps `#f4f4f4` page, `#ffffff` surface, `#161616` text,
  `#525252`/`#6f6f6f` secondary text, `#e0e0e0` border, `#0f62fe` accent.
- **One token set, two palettes**: light and dark are two blocks of the same `--c-*` variables
  (`:root` and `html[data-theme="dark"]`); components only reference them. The light block also
  holds `--c-header-fg:#161616` / `--c-header-hover` because the Carbon white-theme UI shell header
  is light, while the g100 header is dark — the toggle icon follows the header role.
- **Readability**: body `#f4f4f4` on `#161616` is ~15.8:1, secondary `#c6c6c6` ~9.9:1, helper
  `#a8a8a8` ~6.9:1, link `#78a9ff` ~7.8:1, primary button `#0f62fe` with white text as in Carbon
  white, meter track `#525252`, status tags via Carbon g100 `cds-tag` tokens.
- **Screenshots**: `preview.png` / `preview-light.png` — 1440×900 light (primary); `preview-dark.png`
  — 1440×900 dark; `preview-390.png` — 390×844 light mobile. `refs/` holds `ref-carbon.png`
  (light docs), `ref-carbon-g100.png` (official Gray 100 tokens), `state-detail-light.png` and
  `state-detail-dark.png` (resource detail side panel in each theme).

## Libraries (all vendored, no runtime network)

- `@carbon/styles` **1.122.0** `css/styles.css` → `vendor/carbon-styles.css`. Its 105 remote
  `@font-face` rules (1.www.s81c.com) were removed and replaced by `vendor/fonts.css` + 7 IBM Plex
  Latin-1 woff2 files (Sans Light/Regular/Medium/SemiBold/Bold, Mono Regular/Medium), so the page
  renders offline and makes no remote requests. The vendored CSS contains the `.cds--white` and
  `.cds--g100` theme token blocks used by the page.
- `@carbon/web-components` **2.70.0** → `vendor/carbon-wc.iife.js`. Source was the esm.sh bundle
  (`https://esm.sh/@carbon/web-components@2.70.0/es2022/web-components.bundle.mjs`), re-bundled to a
  classic IIFE with `bun build --format=iife --minify`. Reason: ES modules are blocked from `file://`
  by CORS (the first attempt did not upgrade any element), while a CDN import would require network.
  Registers all `cds-*` elements used below.
- `@carbon/icons` **11.94.0** — 15 SVGs copied to `vendor/icons/` and inlined into the HTML
  (notification, help, user--avatar, dashboard, list, warning--alt, security, data-table, meter,
  settings, add, download, arrow--up, arrows--vertical, view). The theme toggle adds Carbon
  `asleep` (moon) and `light` (sun) SVGs, fetched from `@carbon/icons@11.94.0` on 2026-12-24 and
  inlined in the header. No icon paths were hand written.

## Page: Vela Cloud console — "Resource inventory" (fictional product)

- UI shell: fixed 48px `cds-header` (product name, Catalog/Resources/Billing, global actions,
  theme toggle), 256px `cds-side-nav` with icons and active state.
- Page header: `cds-breadcrumb`, 42px Plex Light title, lede, primary "Create resource" + tertiary
  "Export CSV" buttons.
- Dismissible low-contrast `cds-inline-notification` (maintenance).
- Four KPI tiles computed from the resource data (count, MTD spend, running, open alerts) using the
  Carbon label/display type scale.
- Inventory panel: `cds-tabs` (All/Compute/Storage/Networking), `cds-search`, two `cds-dropdown`
  filters, clear-filters button, live result count, selection batch bar, a 12-row data table
  (`cds--data-table` with sortable headers and Carbon-style CPU meters), `cds-pagination`
  (6 per page, page-size 6/12), and a `cds-side-panel` detail drawer.
- Create-resource form (`cds-text-input` + two dropdowns) and toast-style notifications.
- Light style tokens: background `#f4f4f4`, surfaces `#ffffff`, text `#161616` / `#525252` / `#6f6f6f`,
  border `#e0e0e0`, accent `#0f62fe`, 2px panel radius, spacing on the 8px grid, minimal shadows.
  Dark style tokens: the Carbon Gray 100 values listed above.

## Interactions (all real, no placeholders)

- Tab category filter, text search, status and region dropdown filters, clear filters.
- Sorting on Name / Type / Region / Status / CPU with Carbon sort icon states and `aria-sort`.
- Row selection, select-all (with indeterminate state), batch stop/start/delete, clear selection.
- Pagination next/previous and page size 6/12.
- Row or view-icon opens the detail side panel; "Stop/Start resource" inside it updates the table,
  KPIs and tab counts; panel closes through its own close button.
- "Create resource" form adds a row (validated name), updates KPIs/tab counts and shows a success
  notification; "Export CSV" downloads the currently filtered rows; the maintenance notice is
  dismissible.
- Mobile (<1056px): header menu button toggles the slide-in navigation + scrim; side nav state is
  kept in sync with the menu button.
- Theme toggle in the header switches White ↔ Gray 100 for the page and every Carbon component.

## Verification (Chromium headless, `file://`, 2026-12-24)

- `node /tmp/atlas-tools/verify.mjs carbon` → `ok carbon`: no horizontal overflow at
  1440/1280/1024/768/390/360, 0 console/page errors, theme contract and all required screenshots.
- `preview.png` / `preview-light.png`: 1440×900, inspected visually. Matches the Carbon reference:
  Plex Light title, blue primary button, light-blue info banner, white tiles on a `#f4f4f4` page,
  grey table header, blue tags, blue sort indicator.
- `preview-dark.png`: 1440×900 Gray 100 — `#161616` canvas/nav, `#262626` tiles/panel, `#f4f4f4` text,
  Carbon dark buttons/tabs/search/dropdowns/tags/pagination, sun theme-toggle icon in the dark header.
  `state-detail-dark.png` shows the side panel in g100.
- `preview-390.png`: 390×844, document scrollWidth 390, table shows Name/Status/Details with
  secondary columns hidden, drawer 320px flush right; header keeps menu, product title, global
  actions and the theme toggle (help hidden ≤480px).
- Responsive fix: at 768px the table's absolutely positioned Carbon assistive-text span escaped the
  horizontal scroll container (`.table-wrap`) and pushed document scrollWidth to 833. `.table-wrap`
  now has `position: relative; overflow-x: auto`, which contains the 860px table and its assistive
  text; all widths pass.
- Theme contract: light/dark `prefers-color-scheme` selects `data-theme` and the matching
  `cds--white`/`cds--g100` class; the header toggle flips it, stores `atlas-theme:carbon`, and the
  value survives reload; light and dark body backgrounds differ.
- Post-theme smoke test: tab filter → `5 resources`; clicking the first row opens `cds-side-panel`;
  theme toggle flips to dark; `errors: []`.
- Existing CDP interaction run: search "web" → 2 rows; status filter → 2 rows; clear → 6 rows on
  page 1; row checkbox → batch bar "1 resource selected" + indeterminate select-all; CPU sort
  asc/desc first rows `s3-vela-archive-eu` (0%) then `redis-0c9b` (91%); detail panel opens with
  title/label, toggle updates the row; pagination → page 2 "7–12 of 12 items"; page-size 12 → 12
  rows "1–12 of 12 items"; create → 13 resources, tab "All (13)"; notice dismiss removes it.
- No uncaught errors and no failed resources. Only console output is a Carbon info message
  (`enable-v12-autoalign` feature flag). All referenced local files exist; no remote URL is used at
  runtime (except the Cold/Cloudflare note in the CSS comments).

## Notes / limits

- IBM Plex subsets cover Latin-1 only; other scripts fall back to system fonts by design.
- At 1440×900 the page continues below the fold (document height ≈1161px): the preview shows the
  header, KPIs and the first five table rows; pagination sits just below the captured viewport.
- This is a fictional product; no IBM logo or IBM brand copy is reused — only the Carbon style
  language and Carbon components/icons.
- The Carbon docs site has no whole-site dark mode to screenshot; the dark palette was taken from
  the official Gray 100 token table (`ref-carbon-g100.png`) and the vendored `.cds--g100` token block.

## 可调分栏（2026-12-25）

桌面分栏可调：左侧导航宽度（`--nav-w`，180px–40%，主区保留 ≥480px）；≤1055px 导航变抽屉时分隔条隐藏。持久化键 `atlas-split:carbon`。
