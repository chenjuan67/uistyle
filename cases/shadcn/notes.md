# shadcn/ui Neutral (Zinc) — case notes

## Reference check (actually inspected, 2026-12-24)
- **https://ui.shadcn.com/** (evidence: `refs/ref-ui-shadcn.png`): fetched HTML + CSS (`/_next/static/immutable/chunks/1h9gewupv887p.css`), Chromium headless screenshot at 1440×900.
  - CSS tokens found: `--radius: .625rem`; light `--background:#fff`, `--foreground:#0a0a0a`, `--primary:#171717`, `--primary-foreground:#fafafa`, `--muted:#f5f5f5`, `--muted-foreground:#737373`, `--border:#e5e5e5`, `--ring:#a1a1a1`, `--sidebar:#fafafa`; dark `--background:#0a0a0a`, `--card:#171717`, `--primary:#e5e5e5`, `--border:#ffffff1a`, `--muted-foreground:#a1a1a1`.
  - Fonts: `Geist` / `Geist Mono` (@font-face, weight 100–900) with system fallback.
  - Layout: 256 px sidebar (`--sidebar-menu-width: calc(var(--spacing) * 56)`), 8 px spacing scale, 1 px hairline borders, faint shadow, white canvas; marketing header uses black pill CTAs, component cards use ~10 px radius with `rounded-md` controls; muted mono labels for values.
- **https://cal.com/** (evidence: `refs/ref-cal.png`): fetched HTML, screenshot at 1440×900.
  - Near-black pill CTA on white, hairline 1 px borders on badges/inputs, rounded 12–16 px cards, tight tracking display headings, generous whitespace.
- Style language reused only (tokens, type scale, borders, spacing, radii); no logos, brand copy, or screenshots were copied.

## Themes

- **Light is primary** (`preview.png`, `preview-light.png`): the `:root` zinc tokens above (`--background: 0 0% 100%`,
  `--primary: 240 5.9% 10%`), matching the light tokens observed on ui.shadcn.com and the near-black-on-white
  treatment observed on cal.com.
- **Dark** (`preview-dark.png`) keeps the dark zinc block previously present in the case (`--background: 240 10% 3.9%`,
  `--card: 240 10% 3.9%`, `--primary: 0 0% 98%`), the same values recorded from the ui.shadcn.com dark mode CSS
  during the reference pass above.
- Both themes share one token set (`:root` variables, `.card` / `.btn` / `.nav-item` etc. read only
  `hsl(var(--…))`); the palette is selected with `html[data-theme="dark"]` and Tailwind's `dark:` variants via
  `darkMode: ['class', 'html[data-theme="dark"]']`. Status-chip colours keep their own light/dark pairs under the
  same selector.
- Theme contract migration: the old `kestrel-theme` localStorage key and `.dark` class toggle were replaced by
  `<html data-theme="light|dark">`, the stored key `atlas-theme:shadcn`, an inline `<head>` resolver
  (stored value first, else `prefers-color-scheme: dark`), and a visible header toggle carrying
  `data-theme-toggle`. The existing command-palette, user-menu and header theme actions now all flip `data-theme`
  and persist to the new key; the header button's `aria-label` switches between "Switch to dark/light theme".
- Verified with `node /tmp/atlas-tools/verify.mjs shadcn`: prefers-color-scheme maps to the matching `data-theme`,
  light/dark computed backgrounds differ, toggle + reload persistence passes, no overflow 1440→360, zero console errors.

## Implementation
- Fictional product: **Kestrel — AI Gateway** console ("Overview" page). Single `index.html`, no build step, works over `file://`.
- Libraries (fetched from CDN, saved to `vendor/` so the page is fully offline):
  - Tailwind CSS Play CDN **3.4.17** (`cdn.tailwindcss.com/3.4.17`) → `vendor/tailwind.min.js`; `tailwind.config` maps Tailwind colors to shadcn-style CSS variables.
  - Lucide **0.468.0** UMD (`unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js`) → `vendor/lucide.min.js`; 37 distinct icons, 82 rendered SVG icons (no hand-drawn icons).
  - **Geist** 100–900 from Google Fonts (`fonts.googleapis.com/css2?family=Geist:wght@100..900`) → `vendor/fonts/geist.css` + 5 woff2 files.
- Tokens: zinc light/dark variables in `:root` / `.dark`; radius `0.625rem`; cards 12 px, buttons/inputs 8 px; primary `#18181b` (hsl 240 5.9% 10%), border `#e4e4e7`, muted text `#71717a`, sidebar `#fafafa`; dark: bg `#09090b`, card/border `#27272a`, primary `#fafafa`.
- Structure: fixed 256 px sidebar (workspace switcher, search, nav groups, usage meter, account menu) → sticky topbar (breadcrumb, search, theme toggle, notifications) → page header (range dropdown, Create API key) → 4 KPI cards → tabs (Traffic / Spend / Errors) + bar-chart card + Top models card → Recent requests table card → Quick start + Gateway regions → footer → API-key dialog (2-step), command palette, toast.
- Interactive behaviours: tabs (click + arrow keys); table search, status filter, row checkboxes, select-all/indeterminate, clear selection; CSV export (Blob download); date-range switch updating KPI values, delta chips, y-axis labels and bar heights; workspace switcher (sidebar name + breadcrumb); light/dark theme toggle with localStorage; command palette (⌘K, type-to-filter, ↑↓/↵, 5 working actions); create-key form → generated `sk_<env>_…` with copy; Esc/backdrop close; mobile sidebar drawer.

## Verification
- `preview.png` / `preview-light.png` / `preview-dark.png` (1440×900) and `preview-390.png` (390×844) regenerated with
  `/tmp/atlas-tools/shot.mjs` for the matching scheme (inspected).
- Computed-style audit at 1440: body bg `rgb(255,255,255)`, text `rgb(9,9,11)`, primary button `rgb(24,24,27)`, card border `rgb(228,228,231)`, card radius `12px`, Geist loaded (`document.fonts.check('16px Geist') === true`), 82 Lucide SVGs, Tailwind runtime stylesheet present.
- 390×844 screenshots (base, drawer, dialog, command palette) inspected: no horizontal overflow, no clipped/overlapping content; table scrolls inside its card. Live 390 viewport metrics: `innerWidth 390`, `documentElement.scrollWidth 390`, `body.scrollWidth 390`.
- Interaction audit at 1440 (DOM-injected script): tabs, theme toggle, range switch (label → "Last 24 hours", KPI 18,240, chart title "Requests per hour", bar height 32%), workspace switch, search ("alba" → 2 rows), empty state, clear filters (8 rows), status filter (1 row), row select / select-all (8 selected) / clear, key dialog create (`sk_live_…`, 32 chars) + Esc close, palette filter + Enter action, dialog fits (left 495 → right 945 of 1440) — all passed; no page console errors.
- Resource check: Chromium log free of `ERR_FILE_NOT_FOUND` / 404; no external runtime URLs in `index.html`; all assets exist under `vendor/`.
- Issues fixed during QA: `[data-label]` selector collision (chart labels wiped command-palette buttons) → palette uses `data-keywords`; Geist relative font URLs pointed to `fonts/fonts/…` → fixed; input double focus ring removed; mobile dialog button order (Cancel above primary).

## 其它框架的移植（2026-12-25）

Agent prompt 的 Reference stack 里补充了社区移植版本，供非 React 技术栈使用：shadcn/vue（Vue / Nuxt，https://www.shadcn-vue.com/）、shadcn-svelte（Svelte / SvelteKit，https://www.shadcn-svelte.com/）、shadcn-solid（Solid，https://shadcn-solid.com/）、spartan（Angular，https://spartan.ng/）。四者均为非官方、社区维护的同风格重建，不是 shadcn/ui 官方产物；2026-12-25 实测四个链接均 HTTP 200（shadcn-vue 的 GitHub 仓库已迁至 unovue/shadcn-vue）。案例本身仍只用 Tailwind + Lucide 手写，未引入任何移植包。

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏宽度（`--sidebar-w`，180px–35%），主列左内边距随变量同步；<1024px 移动抽屉导航时分隔条隐藏。持久化键 `atlas-split:shadcn`。
