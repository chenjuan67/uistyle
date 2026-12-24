# Ant Design case — notes

## References inspected (2026-12-24)

Evidence screenshots: `refs/ref-ant-design.png`, `refs/ref-pro-ant-design.png` (1440×900 captures, 2026-12-24).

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

## Both themes (light + dark)

- `html[data-theme="light|dark"]` is the single source of truth. An inline script in `<head>` resolves it before first paint: `localStorage['atlas-theme:antd']` first, else `matchMedia('(prefers-color-scheme: dark)')`.
- One toggle button carries `data-theme-toggle` with an accessible label (`切换到深色主题` / `切换到浅色主题`) and sits in the header between the notification bell and the user chip. It flips `data-theme`, persists `atlas-theme:antd`, and React re-renders `ConfigProvider` with the matching theme.
- Page-level colours moved from inline hexes into CSS variables (`:root` for light, `html[data-theme="dark"]` for dark): surfaces, ink/secondary text, hairline borders, and the soft icon-tile pairs for primary/success/error/warning. Structure and components are identical in both themes; only the token blocks differ.
- The dark palette is not hand-picked: `ConfigProvider` receives `algorithm: antd.theme.darkAlgorithm` with the same seed tokens, so the vendored antd 5.29.3 UMD derives it. Docs checked 2026-12-24: https://ant.design/docs/react/customize-theme (200) documents `theme.darkAlgorithm` and the `algorithm` option. Computed styles sampled in headless Chromium (`prefers-color-scheme: dark`): layout `rgb(0,0,0)`, header/cards `rgb(20,20,20)` (#141414), table header `#1D1D1D`, primary button `rgb(22,104,220)` (#1668DC), title `rgba(255,255,255,.85)`, secondary `rgba(255,255,255,.45)`, border `rgb(48,48,48)` (#303030) — i.e. antd's own dark tokens.
- The `#001529` dark sider and `#1677FF` brand mark stay in both themes as the style's identifying trait; the sider's selected item becomes `#1668DC` in dark. Light stays the primary theme.

## Screenshots

- `preview.png` — 1440×900, light (primary theme; the atlas card thumbnail).
- `preview-light.png`, `preview-dark.png` — 1440×900, the same first screen in each theme.
- `preview-390.png` — 390×844 light mobile first screen (header trigger opens the nav drawer; theme toggle stays in the header).
- `refs/state-light.png`, `refs/state-dark.png` — 1440×900 captures of the two theme states.

## Verification (shared tools, 2026-12-24)

`node /tmp/atlas-tools/verify.mjs antd` → `ok` : no horizontal overflow at 1440/1280/1024/768/390/360, zero console errors at every width, `prefers-color-scheme` light/dark selects the matching `data-theme`, the toggle flips it and the choice survives a reload, all four screenshots present.

## 可调分栏（2026-12-25）

桌面分栏可调：Sider 宽度由页面 React 状态驱动（初始 208px，160px–360px 且保留主区 480px，按视口 35% 夹紧）；折叠时隐藏分隔条，展开沿用上次宽度，双击复位 208px；<768px 单列移动布局不渲染分隔条。持久化键 `atlas-split:antd`。
