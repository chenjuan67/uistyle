# macos-light — macOS Grouped Light / Dark (both themes)

Fictional product page: **Kestrel**, a macOS sync app. The page is a working app shell (sidebar +
grouped cards), not a swatch demo. Light is the primary look shown on the atlas card; the page now
ships the macOS dark appearance as a second theme with the same structure.

## References checked (real sites, not from memory)

| Source | Date checked | How verified | What was observed |
| --- | --- | --- | --- |
| https://culturedcode.com/things/ (Things 3) | 2026-12-24 | `curl` of HTML + CSS and a 1440×900 headless Chromium capture, `refs/ref-things.png` | `font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, Roboto, sans-serif`; body text `#303336`; pale cool-grey canvas `#F2F5F7`; white surfaces; single blue accent `#2576EB`/`#5C9CF5` used only for links/actions; radii `.75em`/`1em`; shadow `0 2px 10px rgba(0,0,0,.1), 0 0 0 1px rgba(0,0,0,.05)`; hairline nav bottom border; low-density centred layout. The site does not switch on `prefers-color-scheme`, so it is the light reference only. |
| https://developer.apple.com/design/human-interface-guidelines/dark-mode | 2026-12-24 | Page opened in dark scheme (`refs/ref-apple-dark-mode-dark.png`); `/dark-mode.md` read | Dark Mode uses "dimmer background colors and brighter foreground colors"; dark colors "aren't necessarily inversions" of light ones. System defines **base** (dimmer) and **elevated** (brighter) background sets to create depth; leaves use system semantic colors; contrast at least 4.5:1 (7:1 for small custom text). |
| https://developer.apple.com/design/human-interface-guidelines/materials and `/color` | 2026-12-24 | Markdown endpoints read | Materials create depth between foreground and background; system colors have separate light/dark appearances; vibrancy keeps text legible on dark backgrounds. |
| https://www.craft.do/ | 2026-12-24 | HTML inspected | Confirms the same macOS-family language (light canvas, system sans, restrained accents); no Craft assets copied. |

Style tokens from the atlas entry applied to the light theme: `#F5F5F7` canvas, `#FFFFFF` surface,
`#1D1D1F` text, `#86868B` muted, `#007AFF` accent, 10–12px radii, 1px hairline, `0 1px 2px
rgba(0,0,0,.04)` shadow, Inter/SF Pro stack. No logos, copy, or screenshots from the references were
reused.

## Themes (added 2026-12-24)

- **Contract**: `<html data-theme="light|dark">` is the single source of truth. An inline script in
  `<head>` resolves the theme before first paint (stored value first, else
  `matchMedia('(prefers-color-scheme: dark)')`). The choice is stored under
  `localStorage["atlas-theme:macos-light"]`. One visible button in the header carries
  `data-theme-toggle` (moon icon in light, sun in dark) with an updating accessible label
  (`Switch to dark appearance` / `Switch to light appearance`). The General → Appearance segmented
  control (Light / Dark / Auto) drives the same state: Light/Dark store the choice, while Auto
  removes the stored key and follows the system setting. `meta[name="theme-color"]` follows too.
- **One token set, two palettes**: all component colours now come from semantic CSS variables
  (`--bg`, `--surface`, `--text`, `--muted`, `--fill`, `--border`, `--accent`, `--success-*`, `--tint-*`,
  `--shadow-*`, …). The light and dark values are two blocks of the same variables (`:root` and
  `html[data-theme="dark"]`); no component rule is duplicated. Tailwind colour utilities were replaced
  with typed arbitrary values (`text-[color:var(--muted)]`, `bg-[color:var(--surface)]`,
  `border-[color:var(--border)]`, `divide-[color:var(--border)]`, `shadow-[var(--shadow-card)]`) and
  the tinted Lucide tiles use `.tint-blue|indigo|teal|amber|gray|green`.
- **How the dark palette was derived**: from the macOS dark appearance instead of inverting the light
  palette. The HIG base/elevated model maps to canvas `#1C1C1E` (base) and cards `#2C2C2E` (elevated),
  an additional tertiary fill `#3A3A3C`, labels `#F5F5F7` / secondary `#98989D`, separators
  `rgba(255,255,255,.10)`, accent `#0A84FF` (hover `#409CFF`), success `#30D158`, danger `#FF453A`,
  and dark-appearance tint roles: blue `#409CFF` on 20% blue, indigo `#9E9BFF`, teal `#64D2FF`,
  amber `#FFB340`, gray `#AEAEB2`, success `#30D158`. The brand app tile keeps its blue gradient;
  the switch thumb stays white on both themes, as on macOS. Shadows become dark rings
  (`0 0 0 1px rgba(255,255,255,.08)`), not light drop shadows.
- **Readability check**: body text `#F5F5F7` on `#1C1C1E`/`#2C2C2E` is ~13:1; muted `#98989D` on card
  is ~4.6:1; accent links `#409CFF` on dark surface are ~5.7:1. Focus rings, hover fills, modal
  backdrop, switch off-track, selection highlight and danger text all have dark values.
- **Screenshots**: `preview.png` / `preview-light.png` — 1440×900 light (primary); `preview-dark.png`
  — 1440×900 dark; `preview-390.png` — 390×844 light mobile. Reference/state captures live in
  `refs/`: `ref-things.png`, `ref-apple-dark-mode-dark.png`, `state-modal-light.png`,
  `state-modal-dark.png`. The old `mobile-preview.png` variant was removed; the fixed name is
  `preview-390.png`.

## Libraries (vendored, no build step)

| Library | Upstream | Local file |
| --- | --- | --- |
| Tailwind CSS Play CDN | https://cdn.tailwindcss.com (200) | `vendor/tailwindcss.js` |
| Lucide icons v1.96.0 (ISC) | https://unpkg.com/lucide@latest/dist/umd/lucide.min.js (200) | `vendor/lucide.min.js` |
| Inter 400/500/600/700 (OFL), @fontsource/inter 5.0.16 | https://unpkg.com/@fontsource/inter@5.0.16/files/… (200) | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2` |

All icons come from Lucide via `data-lucide` + `lucide.createIcons({ attrs: { 'stroke-width': 1.75 } })`;
no hand-drawn UI SVGs. Tailwind Play CDN prints its expected production warning as a warning (not an
error). `file://` works offline because every asset is local.

## Page structure

- **Header** (sticky, translucent canvas + blur, hairline bottom): Kestrel gradient app tile,
  "Kestrel / Library", theme toggle, green-dot "All changes saved" pill, initials avatar.
- **Sidebar** (`224px`, sticky): Library group (Overview, Folders, Devices, Activity) + Preferences
  (General); active row = 10% accent tint + accent text. Collapses to a scrollable horizontal tab row
  below `md`.
- **Views** (hash-addressable: `#overview`, `#folders`, `#devices`, `#activity`, `#general`):
  - Overview — sync-status card with "Sync Now", storage meter, recent activity.
  - Folders — search field with clear button, summary counter, folder rows (tinted Lucide tile,
    path/size, status dot, switch), empty state.
  - Devices — 4 devices with inclusion switches, device options.
  - Activity — Today/Yesterday grouped rows.
  - General — settings switches, appearance segmented control (now wired to the theme), conflict
    select, update check.
- **Add-folder modal** — backdrop blur, focus trap, Escape/backdrop/Cancel close, empty-name
  validation, adds an escaped row to the list.
- **Tokens in CSS**: `.card` = 12px radius, `--surface`, `--shadow-card`; switches 42×25px; buttons
  10px radius; accent reserved for primary actions, active nav, switches, meter, links; green only
  for status.

## Interactions (all exercised through Chrome DevTools Protocol)

Sidebar view switching (incl. "View all" → Activity) · folder search/filter + clear + empty state ·
folder sync switches updating status text and counts · add-folder modal (open, empty-submit error,
successful add, close via Escape) · device inclusion switches updating labels · appearance segmented
control (Light/Dark/Auto now also switches the page theme) · conflict select · "Check for Updates"
async state · "Sync Now" async state · header theme toggle. Folder switch re-render restores keyboard
focus to the new switch.

## Verification (2026-12-24)

Environment: Chromium headless, `file://` URL, no server.

- `node /tmp/atlas-tools/verify.mjs macos-light` → `ok macos-light` (responsive overflow + console
  errors + theme contract + required files).
- No horizontal overflow at 1440 / 1280 / 1024 / 768 / 390 / 360; `documentElement.scrollWidth` equals
  `innerWidth` at every width; 0 console errors / page errors.
- Theme: loading with `prefers-color-scheme: light` → `data-theme=light`, with dark →
  `data-theme=dark`; clicking `[data-theme-toggle]` flips it, stores `atlas-theme:macos-light`, and
  the value survives a reload. Light and dark body backgrounds differ.
- Smoke test after theming: Folders view → Add Folder modal opens/closes with Escape; theme toggle
  flips; General → Appearance "Light" returns to light without errors.
- Screenshots regenerated with the shared `shot.mjs`: `preview.png`, `preview-light.png`,
  `preview-dark.png`, `preview-390.png` (all show `errors: none`). Previous checks still hold: mobile
  nav scrolls inside its own container with no page overflow; modal dialog 358px wide at 390; Inter
  400/500/600 loaded and applied.

## 可调分栏（2026-12-25）

桌面分栏可调：页面内导航侧栏宽度（`--sidebar-w`，160px–35%）；<768px 横向导航布局时分隔条隐藏。持久化键 `atlas-split:macos-light`。
