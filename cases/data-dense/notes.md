# data-dense — Sentriq production overview

## References (actually opened and screenshotted)

- **Grafana Play — Kubernetes integration dashboard**: `https://play.grafana.org/d/lAoEVhD7z/home-kubernetes-integration?orgId=1` — opened with Chromium via Playwright, screenshot kept at `refs/grafana-play-kubernetes.png` (1600×1000, 20 panels rendered).
  Observed: 44px global top bar, a compact filter row (data source / cluster / instance / events), KPI stat tiles (Running pods 122, Running containers 270), green/amber panel states, a dense multi-column panel grid with short 12px-style panel titles and ~8px gutters. Default Grafana Play theme is dark; only structure/density was reused, not colors, branding, or copy.
- **Prometheus public demo — Target health** (`https://demo.promlabs.com/targets`): screenshot kept at `refs/prometheus-targets.png` (1440×900).
  Observed: light neutral page, filter row of compact inputs, grouped cards with 2–3px status accent strips, pale-green `UP` pills, inline mono label chips, small metadata under primary values. Measured via getComputedStyle: body/table 14px, table row 64px — its density comes from chips and inline meta rather than tiny type.
- Datadog and Bloomberg Terminal are listed in the style metadata but were not independently re-verified this run.

## Style language applied

- Page background `#EAEEF3`, surfaces `#FFFFFF`, borders `1px #D8DEE7`, radius `6px`, accent `#2563EB`.
- Body 12px Inter; KPI labels 10.5px; table header 10px uppercase `0.03em`; KPI values 20px; 8px gutters between panels; 28–29px table rows.
- Semantic color only on data: green = healthy/SLO budget, amber = degraded/warn, red = critical/5xx/alarm; blue for neutral series and accent.

## Libraries (all vendored locally, no network at runtime)

| Library | Version | Files | Source |
|---|---|---|---|
| Chart.js | 4.4.7 | `vendor/chart.umd.min.js` | jsDelivr `chart.js@4.4.7/dist/chart.umd.min.js` |
| Tabulator | 6.3.1 | `vendor/tabulator.min.js`, `vendor/tabulator.min.css` | jsDelivr `tabulator-tables@6.3.1` |
| Tailwind CSS (browser build) | 4.0.9 | `vendor/tailwind.js` | jsDelivr `@tailwindcss/browser@4.0.9/dist/index.global.js` |
| Lucide | 0.469.0 | `vendor/lucide.min.js` | jsDelivr `lucide@0.469.0/dist/umd/lucide.min.js` |
| Inter (fontsource) | 5.0.16 | `vendor/inter-{400,500,600,700}.woff2` | jsDelivr `@fontsource/inter@5.0.16` |

All downloads returned HTTP 200; JS files passed a Node syntax parse check. Tailwind utilities are used in markup (e.g. `flex-1 min-w-0`, `flex flex-wrap items-center gap-x-2 gap-y-1`, `select-none`); the browser build logs its standard "not for production" console warning. Icons come from Lucide (`data-lucide`), no hand-written SVG icons.

## Page structure

- 208px sidebar (brand, Monitor / Analyze / Configure nav, alert badge, on-call user footer; off-canvas drawer under 900px).
- 44px sticky topbar (breadcrumbs + env pill, global search with ⌘K, time range segmented control, Live/Pause control, updated stamp, bell badge).
- Amber alert strip with dismiss.
- 6 KPI cards (Requests/min, p95 latency, 5xx error rate, CPU, memory, active connections), each with delta chip and Chart.js sparkline.
- Charts row: request throughput line (2xx/4xx/5xx, dual axis), latency percentiles line (p50/p95/p99), SLO error-budget doughnut with ledger.
- Services panel: Tabulator table (20 synthetic services), fixed header, 372px internal scroll, header sorting, external search + status chips, CSV export.
- Footnote with library versions.

Interactions: time range (15m/1h/6h/24h) regenerates all series and KPIs; Live/Pause toggles 2-second streaming updates; table column sort; service search and status filters; CSV export; alert dismissal; mobile sidebar drawer (Esc/backdrop close).

## Verification (Chromium 159 headless, Playwright, `file://`)

- 1440×900 → `preview.png`: `scrollWidth == clientWidth == 1440`; no element beyond the viewport; KPI row = 6 cards; 3 chart canvases (466×203, 466×203, 222×160) + 6 sparklines; Tabulator shows 20 rows with its own 372px scroll area; full page fits 900px (content bottom 838px). No console errors, no failed requests, no HTTP ≥ 400. All 4 Inter weights report `loaded`; Tailwind utility probe computes `display:flex; gap:8px`.
- 390×844 → `preview-390.png` (plus full-page check): `scrollWidth == clientWidth == 390`; KPI grid 2 columns, charts 1 column; table scrolls internally (content 804px in a 376px viewport) without widening the page; drawer toggles open (`left=0`, `aria-expanded=true`, backdrop visible) and closed (`left=-216`).
- Interaction checks: 6h range switches `aria-pressed`, panel meta, SLO window and KPI value; pause → label `Paused`, `aria-pressed=false`; search `pay` → `1 of 20` (payments-webhook); Degraded chip → `3 of 20`; RPS header sort → checkout-api first, `20 of 20`; CSV download yields `sentriq-services.csv`; alert dismiss removes the strip; resuming live updates the timestamp. Initial sort (error rate desc) puts `payments-webhook` (Critical) on top.

No files outside `cases/data-dense/` were modified (`index.html`, `README.md` timestamps unchanged).

## Both themes (light + dark)

- `html[data-theme="light|dark"]` is the single source of truth; CSS selects the dark palette with `html[data-theme="dark"]`, not a bare `prefers-color-scheme` query. An inline script in `<head>` sets it before first paint from `localStorage['atlas-theme:data-dense']`, else `matchMedia('(prefers-color-scheme: dark)')`.
- One visible toggle button carries `data-theme-toggle`, `aria-label` "Switch to dark theme" / "Switch to light theme" and a lucide moon/sun icon, in the 44px topbar next to the Live control. It flips `data-theme`, persists `atlas-theme:data-dense`, and redraws the canvas charts and Tabulator table.
- Both themes share one structure and one role-based token set. Every literal colour in the stylesheet became a `:root` variable and the dark values live in one `html[data-theme="dark"]` block: background/surface/borders, ink/muted/faint text, semantic green/amber/red pairs, control/chip/hover/track tones, the amber alert strip, and the Chart.js palette (`--chart-blue`, `--chart-teal`, `--chart-red`, `--chart-green`, `--chart-grid`, `--chart-tick`, `--chart-legend`, `--chart-tooltip`, `--chart-donut-track`). Chart.js reads these tokens through `getComputedStyle`, so the canvas series, gradients, tick labels and doughnut follow the toggle; Tabulator keeps styling from the same CSS.
- Dark palette derived from the **Grafana Play dark dashboard** already in `refs/grafana-play-kubernetes.png` (the reference the style notes list as a dark dashboard). Sampled from that screenshot: chrome `#040608` (topbar/sidebar), canvas `#111419`, secondary text `#9299A2`, primary text `#C9CED4`, accent blue `#326DE6`, success green `#5BA94D`. Applied here: page `#0E1116`, panels `#181C23` (one step lighter than the canvas so the 6px-radius panel grid still reads), panel header/ledger strip `#1C2128`, borders `#2A2F37`/`#252A32`, ink `#D8DDE3`, muted `#9299A2`, faint `#6B727C`, accent `#4C8DFF` (Grafana's blue lifted for dark text contrast), green `#5BA94D`, amber `#D9A03A`, red `#E5484D`. Density, 12px Inter, 10px uppercase table headers and semantic-only colour are unchanged.
- `preview.png`, `preview-light.png`, `preview-dark.png`, `preview-390.png` regenerated; `refs/state-light.png` and `refs/state-dark.png` capture both theme states.

## Verification (shared tools, 2026-12-24)

`node /tmp/atlas-tools/verify.mjs data-dense` → `ok` : no horizontal overflow at 1440/1280/1024/768/390/360, zero console errors (the Tailwind browser-build notice is a warning, not an error), `prefers-color-scheme` selects the matching theme, the toggle flips and survives reload, the two theme screenshots and the mobile screenshot exist. `node /tmp/atlas-tools/shot.mjs` reported `errors: none` for both schemes.

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏宽度（`--sidebar-w`，160px–35%）；≤900px 抽屉式导航时分隔条隐藏。持久化键 `atlas-split:data-dense`。
