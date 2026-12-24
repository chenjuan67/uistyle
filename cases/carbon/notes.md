# carbon — IBM Carbon case study

## Reference checked (not from memory)
- https://carbondesignsystem.com/ — fetched HTML; client-side shell, only navigation text is server-rendered.
- https://carbondesignsystem.com/components/data-table/usage/ — fetched HTML/CSS and captured a
  1440×900 Chromium headless screenshot. Observed in that screenshot and the fetched CSS:
  - 48px white top header with the product title, 20px line icons and text actions; 256px left side
    navigation with a grey selected item plus a 3px blue bar on its left edge.
  - Large display heading in IBM Plex Sans Light (300 weight); body copy in IBM Plex Sans.
  - `#0f62fe` as action/link/accent colour; a light-blue pill tag ("Stable"); text tabs whose active
    item gets a 2px blue underline; dense, information-first layout rather than decorative cards.
- https://cloud.ibm.com/ — product context for the page composition (UI-shell header + side nav +
  white data-table surface), consistent with the Carbon documentation screenshots.

## Libraries (all vendored, no runtime network)
- `@carbon/styles` **1.122.0** `css/styles.css` → `vendor/carbon-styles.css`. Its 105 remote
  `@font-face` rules (1.www.s81c.com) were removed and replaced by `vendor/fonts.css` + 7 IBM Plex
  Latin-1 woff2 files (Sans Light/Regular/Medium/SemiBold/Bold, Mono Regular/Medium), so the page
  renders offline and makes no remote requests.
- `@carbon/web-components` **2.70.0** → `vendor/carbon-wc.iife.js`. Source was the esm.sh bundle
  (`https://esm.sh/@carbon/web-components@2.70.0/es2022/web-components.bundle.mjs`), re-bundled to a
  classic IIFE with `bun build --format=iife --minify`. Reason: ES modules are blocked from `file://`
  by CORS (the first attempt did not upgrade any element), while a CDN import would need network.
  Registers all `cds-*` elements used below.
- `@carbon/icons` **11.94.0** — 15 SVGs copied to `vendor/icons/` and inlined into the HTML
  (notification, help, user--avatar, dashboard, list, warning--alt, security, data-table, meter,
  settings, add, download, arrow--up, arrows--vertical, view). No icon paths were hand written.

## Page: Vela Cloud console — "Resource inventory" (fictional product)
- UI shell: fixed 48px `cds-header` (product name, Catalog/Resources/Billing, global actions),
  256px `cds-side-nav` with icons and active state.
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
- Style tokens: background `#f4f4f4`, surfaces `#ffffff`, text `#161616` / `#525252`, border
  `#e0e0e0`, accent `#0f62fe`, 2px panel radius, spacing on the 8px grid, minimal shadows.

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

## Verification (Chromium headless, `file://`)
- `preview.png`: 1440×900, `--virtual-time-budget=12000`, inspected visually. First content matches
  the Carbon reference: Plex Light title, blue primary button, light-blue info banner, white tiles
  on a `#f4f4f4` page, grey table header, blue tags, blue sort indicator.
- `preview-390.png`: 390×844 via CDP `Emulation.setDeviceMetricsOverride`
  (headless `--window-size=390` clamps to ~485 CSS px). `documentElement.scrollWidth === clientWidth === 390`
  before and after opening the side panel; tabs end at x=348 inside the 356px panel; table shows
  Name/Status/Details with the secondary columns hidden; the drawer is 320px wide and flush right.
- CDP interaction run: tab filter → 5 compute rows; search "web" → 2 rows; status filter → 2 rows;
  clear → 6 rows on page 1; row checkbox → batch bar "1 resource selected" + indeterminate select-all;
  CPU sort asc/desc first rows `s3-vela-archive-eu` (0%) then `redis-0c9b` (91%); detail panel opens
  with title/label, toggle updates the row; pagination → page 2 "7–12 of 12 items"; page-size 12 →
  12 rows "1–12 of 12 items"; create → 13 resources, tab "All (13)"; notice dismiss removes it.
- No uncaught errors and no failed resources. Only console output is a Carbon info message
  (`enable-v12-autoalign` feature flag). All referenced local files exist; no remote URL is used at
  runtime (the CSS keeps only comment links to caniuse/sass/github).

## Notes / limits
- IBM Plex subsets cover Latin-1 only; other scripts fall back to system fonts by design.
- At 1440×900 the page continues below the fold (document height ≈1161px): the preview shows the
  header, KPIs and the first five table rows; pagination sits just below the captured viewport.
- This is a fictional product; no IBM logo or IBM brand copy is reused — only the Carbon style
  language and Carbon components/icons.
