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
