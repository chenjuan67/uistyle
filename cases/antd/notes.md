# Ant Design case — notes

## References inspected (2026-12-24)

- https://ant.design/ — fetched the live HTML and screenshotted it with headless Chromium. The served markup contains `#1677ff` (90×), `#1677FF` (11×), `#001529` (2×) and `border-radius:6px` (13×); the screenshot shows white sticky header, white cards on a light page, `#1677FF` filled primary buttons ("开始使用") and 6px-radius controls.
- https://pro.ant.design/ — screenshotted the current Pro v6 demo: 56px white top bar, logo + menu sidebar, card-based dashboard on `#F0F2F5`-like content background. Pro v6 ships a light sidebar, but the classic Pro v5/admin convention and the style's own spec ("深色侧边导航", prompt `#001529` sidebar) use the dark sidebar; `#001529` is confirmed in ant.design's own CSS. This case combines the dark `#001529` sider with the current light header/content language.

## Style features reproduced

- `#1677FF` primary (buttons, links, selected menu, active pagination), hover `#4096FF` comes from antd itself.
- 6px radius on buttons, inputs, selects, cards, menu items, tags; 1px `#F0F0F0` borders.
- Layout background `#F0F2F5`, white surfaces, text `#1F1F1F`, secondary `#8C8C8C`.
- 208px dark `#001529` sidebar with `#1677FF` selected item; collapses to 64px via header trigger; becomes a 232px left Drawer below 768px.
- Dense enterprise table: 8 columns, 5 rows/page, size 12px cell padding, header `#FAFAFA`, hover rows and clear `详情 / 通过 / 删除` feedback.
- Chinese-first system stack with PingFang SC / Inter fallbacks, 14px base.

## Libraries & CDN

All libraries are **real packages vendored from unpkg into `vendor/`** so the page opens offline from `file://` with no runtime network:

- React 18.3.1 UMD (`react.production.min.js`), ReactDOM 18.3.1 UMD
- **Ant Design 5.29.3 UMD** (`antd.min.js`) — actual antd components, tokens via `ConfigProvider.theme`
- **@ant-design/icons 5.6.1 UMD** (`antd-icons.min.js`) — every icon incl. the fictional brand mark uses `ThunderboltFilled`; no hand-written SVG icons
- dayjs 1.11.23 (required by antd UMD), htm 3.1.1 (tiny JSX-like template tag)
- `reset.css` from antd 5.29.3

No logo or copy from Ant Design is reused; the product is a fictional "云枢工作台" approval console.

## Page structure

- `Layout` → dark `Sider` (logo, menu: 工作台/审批中心/订单管理/客户管理/数据分析/系统设置, version footer) + `Header` (collapse/menu trigger, breadcrumb on desktop or title on mobile, search, notification badge, user chip) + `Content` on `#F0F2F5`.
- Content: page heading + 导出 / 新建审批, four `Statistic` cards (counts derived from live data), filter `Form` (keyword / type / status / actions), table `Card` (count tag, `Segmented` 全部/加急, refresh, 8-column `Table`, pagination).
- Overlays: `Modal` create form (title, type select, amount `InputNumber`, priority radio, textarea), `Drawer` detail with `Descriptions` + `Timeline` + approve/reject, `Popconfirm` delete, mobile nav `Drawer`.
- Interactions: keyword filter + reset, 加急 segmented filter, pagination, detail drawer, approve/reject, delete confirmation, create modal adding a row, refresh loading, collapse sider, mobile drawer. In-app feedback via `App.useApp()` message API.

## Verification (headless Chromium 159)

- `preview.png`: 1440×900, `file://`, `--virtual-time-budget=8000`, scrollbars hidden by flag; reviewed visually — dark sider, header breadcrumb, 4 stat cards, filter card, dense table and pagination all fully visible.
- Computed at desktop: primary `rgb(22, 119, 255)`, button radius `6px`, sider `208px` / `rgb(0, 21, 41)`, table header `rgb(250, 250, 250)`, content padding `24px`.
- 390×844 via CDP device emulation (`--window-size=390` is clamped to 500 by headless Chromium): `preview-390.png`; `scrollWidth === clientWidth === 390`, no sider (header trigger opens the 232px drawer), header search hidden, content padding 12px, table scrolls internally (1118px content in a 364px viewport) without page overflow.
- Interaction results from CDP: keyword `SP-2026-1280` → 1 row / "1 条"; reset → 26; page 2 first row `SP-2026-1275`; 加急 → 4 rows all tagged 加急; detail drawer opens "审批详情" with 3 timeline steps; delete Popconfirm → 25 条 with message; create modal submits and adds `SP-2026-1301` at top → 26 条.
- No console errors and no failed resource requests; every script/style is local under `vendor/`, no external URLs in `index.html`.
