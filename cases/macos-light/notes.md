# macos-light — macOS Grouped Light

Fictional product page: **Kestrel**, a macOS sync app. The page is a working app shell (sidebar + grouped white cards), not a swatch demo.

## References checked (real sites, not from memory)

| Source | How verified | What was observed |
| --- | --- | --- |
| https://culturedcode.com/things/ (Things 3) | `curl` of HTML + `things.css`/`shared.css`, plus a 1440×900 headless Chromium screenshot | `font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, Roboto, sans-serif`; body text `#303336`; pale cool-grey canvas `#F2F5F7`; white surfaces; single blue accent `#2576EB`/`#5C9CF5` used only for links/actions; radii `.75em`/`1em`; shadow `0 2px 10px rgba(0,0,0,.1), 0 0 0 1px rgba(0,0,0,.05)`; hairline nav bottom border; low-density centred layout |
| https://developer.apple.com/design/human-interface-guidelines/ and `/materials.md` | Page is JS-only; the Markdown endpoint returns 200 | HIG defines materials as "a visual effect that creates a sense of depth, layering, and hierarchy between foreground and background elements" — basis for white grouped cards over a grey canvas |
| https://www.craft.do/ | 200, HTML inspected | Confirms the same macOS-family language (light canvas, system sans, restrained accents); no Craft assets copied |

Style tokens from the atlas entry applied directly: `#F5F5F7` canvas, `#FFFFFF` surface, `#1D1D1F` text, `#86868B` muted, `#007AFF` accent, 10–12px radii, 1px `#E5E5EA`-equivalent hairline, `0 1px 2px rgba(0,0,0,.04)` shadow, Inter/SF Pro stack. No logos, copy, or screenshots from the references were reused.

## Libraries (vendored, no build step)

| Library | Upstream | Local file |
| --- | --- | --- |
| Tailwind CSS Play CDN | https://cdn.tailwindcss.com (200) | `vendor/tailwindcss.js` |
| Lucide icons v1.96.0 (ISC) | https://unpkg.com/lucide@latest/dist/umd/lucide.min.js (200) | `vendor/lucide.min.js` |
| Inter 400/500/600/700 (OFL), @fontsource/inter 5.0.16 | https://unpkg.com/@fontsource/inter@5.0.16/files/… (200) | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2` |

All icons come from Lucide via `data-lucide` + `lucide.createIcons({ attrs: { 'stroke-width': 1.75 } })`; no hand-drawn UI SVGs. Open question: the Play CDN prints one expected production warning in the console; there are no errors. `file://` works offline because every asset is local.

## Page structure

- **Header** (sticky, translucent `#F5F5F7/85` + blur, hairline bottom): Kestrel gradient app tile, "Kestrel / Library", green-dot "All changes saved" pill, initials avatar.
- **Sidebar** (`224px`, sticky): Library group (Overview, Folders, Devices, Activity) + Preferences (General); active row = 10% blue tint + `#007AFF` text. Collapses to a scrollable horizontal tab row below `md`.
- **Views** (hash-addressable: `#overview`, `#folders`, `#devices`, `#activity`, `#general`):
  - Overview — sync-status card with "Sync Now", storage meter, recent activity.
  - Folders — search field with clear button, summary counter, folder rows (tinted Lucide tile, path/size, status dot, switch), empty state.
  - Devices — 4 devices with inclusion switches, device options.
  - Activity — Today/Yesterday grouped rows.
  - General — settings switches, appearance segmented control, conflict-resolution select, update check.
- **Add-folder modal** — backdrop blur, focus trap, Escape/backdrop/Cancel close, empty-name validation, adds an escaped row to the list.
- **Tokens in CSS**: `.card` = 12px radius, white, `0 0 0 1px rgba(0,0,0,.06)` + `0 1px 2px rgba(0,0,0,.04)`; switches 42×25px; buttons 10px radius; `#007AFF` reserved for primary actions, active nav, switches, meter, links; green `#34C759`/`#1E9E4A` only for status.

## Interactions (all exercised through Chrome DevTools Protocol)

Sidebar view switching (incl. "View all" → Activity) · folder search/filter + clear + empty state · folder sync switches updating status text and counts · add-folder modal (open, empty-submit error, successful add, close via Escape) · device inclusion switches updating labels · appearance segmented control · conflict select · "Check for Updates" async state · "Sync Now" async state. Folder switch re-render restores keyboard focus to the new switch.

## Verification

Environment: Chromium 159.0.8154.58 headless, `file://` URL, no server.

- `preview.png` — 1440×900, initial Overview, reviewed visually.
- `mobile-preview.png` — 390×844, reviewed; Folders view and modal also checked at 390 during CDP run.
- CDP results: `document.documentElement.scrollWidth === innerWidth` at 1440 (1440) and 390 (390); mobile nav scrolls inside its own container (479px content in 366px) with no page overflow; modal dialog 358px wide at 390.
- Resources: 6 responses, 0 failed requests, 0 HTTP ≥ 400, 0 JS exceptions, 0 renderer crashes; 34 `svg.lucide` icons rendered, 0 unconverted `i[data-lucide]`. Only console output is the known Tailwind Play CDN production warning.
- Fonts: Inter 400/500/600 loaded and applied.
