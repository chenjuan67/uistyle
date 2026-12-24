# dark-dev — Relay deploy console

Style id: `dark-dev` (Dark Dev-Tool / Linear-style). Case built as a fictional "Relay" deployment
dashboard with the atlas tokens: canvas `#09090B`, surface `#141416`, 1px border `#262626`,
text `#EDEDEF`, muted `#8B8B94`, accent `#34D399`, 10px card radius, Inter + JetBrains Mono.

## Real references actually inspected

| Reference | Evidence | Observed style traits |
|---|---|---|
| https://linear.app/ | `refs/ref-linear.png` (headless Chromium, 1440×1000); fetched HTML | Near-black canvas (#08090A appears 193× in the page HTML), near-black app frame with 1px borders and ~10px radii, tight-tracked sans headline, dense left sidebar (icon nav + tiny uppercase group labels), list-first issue pane, compact pill tabs, dark floating command/composer panel, white primary button, muted gray text hierarchy. No gradients. |
| https://www.raycast.com/ | `refs/ref-raycast.png` (1440×1000) | Pure-black canvas, large centered headline, white primary button, pill nav in a 1px-bordered container, monospace "Install via Homebrew" technical line, accent used sparingly. |

Brand assets/copy were not copied; only the visual language (near-black panels, hairline borders,
compact density, mono technical values, restrained status color) was reused.

## Libraries (all vendored, no build step, works over file://)

- Tailwind CSS Play CDN 3.4.16 — `vendor/tailwind.js` (layout, spacing, typography; inline `tailwind.config` for tokens/fonts).
- Lucide 0.468.0 — `vendor/lucide.min.js`; every icon is `<i data-lucide="…">`, no hand-written SVG.
- Chart.js 4.4.7 — `vendor/chart.umd.min.js`; build-duration sparkline in the detail pane.
- Inter 400–700 + JetBrains Mono 400–600 — `vendor/fonts/fonts.css` + 14 localized woff2 files (Google Fonts CSS downloaded and rewritten to relative URLs).

## Page structure

- Top bar: brand, `acme / web-app` breadcrumb, palette trigger (`⌘K`), `production` env chip, bell, avatar.
- Sidebar: workspace switcher, workspace nav (Overview / Deployments active / Issues 3 / Logs / Insights),
  Projects list, "All systems operational" footer + `v2.14.0`, command-menu hint. Off-canvas drawer below `lg`.
- Page header: title/description + Refresh / New deploy.
- Filter row: All/Ready/Building/Failed tabs with counts, live text filter.
- Two-pane main: deployment list (status icon, message, mono SHA/branch, badge, duration, age) beside a
  detail pane (meta grid, build checks, Chart.js sparkline, mono log preview, Copy SHA / Roll back).
- Command palette overlay: actions + deployment search, Arrow/Enter/Esc handling.
- Toast for actions.

## Interactions

1. Status tabs filter the list (counts always reflect the full dataset).
2. Live search filters by message, SHA, branch, author, id; empty state with "Clear filters"; `/` focuses the input.
3. Clicking a row swaps the detail pane (checks, logs, chart, badge).
4. "New deploy" / "Roll back" inserts a Building deployment, then flips to Ready after 2.6s and re-renders counts/list/detail/toast.
5. Copy SHA (clipboard with `execCommand` fallback), Refresh feedback, View logs toast.
6. `⌘K` / `Ctrl+K` (or search button) opens the command palette; filtering, arrow navigation, Enter executes, Esc/backdrop closes.
7. Mobile (<lg): sidebar drawer via hamburger; backdrop close; row click updates the detail below the list.

## Verification

- `preview.png` — 1440×900, file://, balanced two-pane layout; `refs/state-390.png` — 390×844.
- `refs/palette-open.png`, `refs/drawer-390.png` — overlay states.
- Headless interaction harness (temporary, removed) reported:
  `rows=10 | failedRows=2 | buildingRows=1 | searchRows=1 | emptyState=yes | afterClearRows=10 |
  selected=#4818/checks=4/badge=Failed | newDeploy=#4822/status=Building/rows=11 |
  paletteOpen=true | paletteItems=1 | afterPaletteEnter=failed/paletteClosed=true |
  deployReady=Ready/dur=4 checks | mobileScrollW=382/clientW=382/overflow=false | wideEls=0`.
- Console: only Tailwind Play CDN's expected "not for production" advisory; no 404s, no uncaught errors.
- All assets are local; no network needed to open the page.

## Theme

Single-polarity by design: a dark developer tool has no light variant, so the page ships dark only
and offers no theme toggle. Screenshots: `preview.png` and `preview-390.png` (dark).

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏宽度（`--sidebar-w`，180px–35%，主区保留 ≥520px）；<1024px 移动抽屉导航时分隔条隐藏。持久化键 `atlas-split:dark-dev`。
