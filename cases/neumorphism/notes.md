# Neumorphism — Halo home comfort dashboard

Live case for style `neumorphism` from `ui-style-atlas/index.html`. Static page, no build step, opens over `file://`; no runtime network requests.

- `index.html` — Halo dashboard (fictional smart-home product; no real brand assets/logos reused)
- `styles.css` — layout + Halo-specific controls on top of the softui-css tokens
- `app.js` — thermostat dial, lighting, music, navigation, ventilation
- `vendor/` — softui-css, Phosphor icons, Inter (all vendored locally)
- `refs/` — screenshots of the live references checked, plus `state-light.png` / `state-dark.png`
- `preview.png`, `preview-light.png`, `preview-dark.png` (1440×900; `preview.png` is the light primary screen the atlas card shows) and `preview-390.png` (390×844)

## References checked live (2026-12-24)

| Source | What was verified | Evidence |
|---|---|---|
| [neumorphism.io](https://neumorphism.io/) | Monochrome `#E0E0E0` surface; raised square with dual shadow (white top-left, grey bottom-right), `50px` radius, raised settings panel, navy slider tracks, pressed segmented buttons; generator output e.g. `box-shadow: 20px 20px 60px #bebebe, -20px -20px 60px #ffffff` | `refs/neumorphism-io.png`, headless Chromium, HTTP 200 |
| [Creative Tim Soft UI Dashboard 3](https://demos.creative-tim.com/soft-ui-dashboard/pages/dashboard.html) | Real product dashboard: soft blue-grey background, same-tone white cards with large radii and layered soft shadows, inset/pressed active nav item, pill inputs, muted small text, one warm accent for data | `refs/softui-dashboard.png`, live demo HTTP 200 |
| [softui-css docs](https://softui-css.netlify.app/) / npm `softui-css@1.16.3` | Live neumorphic CSS library; default tokens `--sui-bg:#E4E9F0`, `--sui-shadow-light:#FFF`, `--sui-shadow-dark:#B8C0CC`, radius 16/24, components used below | npm registry + jsDelivr files inspected |

Observed style traits carried into the case: one continuous `#E8ECF2` surface for background/cards/controls; raised elements = white highlight from top-left + cool grey shadow bottom-right; inset tracks and pressed items; 270° tactile dial with a raised knob; 20px card radius; low-contrast `#7AA2E3` accent used only on fills/icons; muted `#4D5A6D`/`#526072` text; Inter; controls read as soft plastic, not flat cards.

## Libraries (all local, downloaded 2026-12-24, HTTP 200)

| Library | Version / license | Local path | Used for |
|---|---|---|---|
| softui-css | 1.16.3 / MIT | `vendor/softui/softui.min.css`, `softui.min.js` | Cards, toggles, range sliders, segmented control, radial gauges, bar chart, pill/button shadows, dark theme + persistence; tokens overridden to atlas values (`#E8ECF2`, shadows `#FFFFFF`/`#C2CAD7`, radius 20px) |
| @phosphor-icons/web | 2.1.2 / MIT | `vendor/phosphor/regular/style.css`, `Phosphor.woff2` | All icons via `<i class="ph ph-…">`; no hand-drawn icon SVG |
| @fontsource-variable/inter | 5.3.2 / OFL-1.1 | `vendor/inter/inter.css`, latin + latin-ext woff2 | Inter Variable (atlas font) |

The only inline SVG is the `<circle>` markup required by softui-css's radial-progress component (a chart primitive, not an icon). No copied logos, illustrations or text; all copy is original for Halo.

## Page structure

- **Sidebar**: brand, section nav (Overview active), today's energy inset card, profile row.
- **Topbar**: date, greeting, weather pill, softui theme toggle, avatar.
- **Thermostat** (hero): 270° radial ring built on the softui radial component + pointer-drag knob, current target in the centre, native range and ± buttons, Heat/Cool/Auto/Fan segmented control, live status + ETA, per-mode accent.
- **Air & comfort**: two lib radial gauges (humidity 46%, air score 82), three inset metric rows, sensor insight note, ventilation toggle.
- **Lighting**: power toggle, brightness slider, four one-click colour presets (Warm/Focus/Movie/Sleep) that set colour + brightness, lamp glow driven by CSS vars, schedule footer.
- **Energy**: kWh figure, 7-day softui bar chart (`data-value`/`data-max`), trend pill.
- **Now playing**: gradient vinyl disc, waveform, play/pause, prev/next, volume slider with icon + pill feedback.
- **Footer**: device status line. Responsive: ≤1100 sidebar → horizontal bar; ≤960 hero stacks, panels 2-up; ≤680 single column, 218px dial, scrollable nav.

## Interactions (all verified by driving the real DOM)

1. Temperature: drag the dial, use the range, ± buttons, or Arrow/PageUp/Home/End keys on the dial (16.0–28.0 °C, 0.5 steps). Readout, knob, arc, status, ETA and ARIA values update together; modes recolour and relabel the action (Heating/Cooling/Holding/Fan only).
2. Lighting: power switch, brightness slider (updates glow + `aria-valuetext`), preset buttons (colour + brightness + power), manual slider switches the hint to "Custom".
3. Music: play/pause (icon, aria-pressed, label, disc + waveform animation), next/prev track, volume feedback.
4. Ventilation toggle (status text), sidebar active state, atlas light/dark theme toggle (topbar sun/moon button, `atlas-theme:neumorphism` in localStorage).

## Themes (light and dark)

- Contract: `<html data-theme="light|dark">` is the single source of truth. An inline `<head>` script resolves it before first paint (localStorage `atlas-theme:neumorphism`, else `prefers-color-scheme`), and `app.js` flips it from the topbar sun/moon button carrying `data-theme-toggle`, keeping `aria-label` and the icon in sync and persisting the choice. softui-css's own `data-sui-theme-toggle` hook was removed from that button, so the library's `sui-theme` storage and auto-init no longer run and do not fight the atlas key; softui still supplies component CSS and its `[data-theme=dark]` token block, and `styles.css` overrides the palette in `html[data-theme="dark"]`.
- Dark palette derivation: softui-css 1.16.3 ships its own dark tokens (`[data-theme=dark]` in `vendor/softui/softui.min.css`: `--sui-bg:#2A2D35`, `--sui-bg-light:#31343C`, `--sui-bg-dark:#23262D`, `--sui-shadow-light:#33363F`, `--sui-shadow-dark:#1E2027`, `--sui-text:#E2E8F0`). The case keeps every role and lifts the canvas slightly (`#282C34`, `#30353E`, `#20242B`) with inverted soft shadows (`#343A44` highlight top-left, `#1B1E24` shade bottom-right), so the identifying trait — one continuous surface with dual soft shadows, never a card on a second colour — survives on dark. Accent and link text are the light blues re-tuned for the dark canvas (`#8FB1EA`, `#B7CEF4`).
- Reference check for dark: [neumorphism.io](https://neumorphism.io/) and the [Creative Tim Soft UI Dashboard 3](https://demos.creative-tim.com/soft-ui-dashboard/pages/dashboard.html) demo publish no dark mode, so the dark mapping follows the `[data-theme=dark]` token block shipped by softui-css itself — the library the case is built on — keeping the same dual-shadow rule measured in the light references. `refs/state-light.png` and `refs/state-dark.png` keep the rendered 1440×900 states of both themes.

## Acceptance

- Chromium 159 headless, `file://`. Previews regenerated with the shared capture tool (`/tmp/atlas-tools/shot.mjs`, 600 ms settle, light and dark colour schemes); both radial gauges are fully drawn in `preview*.png`.
- Network: 9 local requests (HTML, 4 CSS, 2 fonts, 2 JS), **0 failures, 0 console errors**; `document.fonts.check` true for Inter Variable and Phosphor.
- Desktop: `scrollWidth 1440 = innerWidth`, cards fully in the 900px viewport (hero 89–520, panels 542–792, footer ~813). 390: `scrollWidth 390 = innerWidth`, no non-scroller overflow, dial 218px (86–304). 768 and 1024 also no overflow; nav reports 485/485. At 390 the nav is intentionally `overflow-x:auto` (485px content / 338px viewport).
- Computed contrast against `#E8ECF2` (light): text 10.11, muted 5.91, light-muted 5.41, accent text 5.45. Dark (`#282C34`): 11.36 / 5.64 / 5.07 / 8.77 — all AA for normal text. `verify.mjs neumorphism` after the theme change: no overflow at 1440/1280/1024/768/390/360, zero console errors, toggle flips and survives reload.
- A11y structure: no unlabeled buttons/inputs, no duplicate ids, one h1, labeled h2 cards; dial has `role="slider"`, `tabindex="0"`, min/max/now/valuetext and keyboard support while the native range remains the primary accessible control; status is `aria-live="polite"`; focus-visible rings; decorative icons `aria-hidden`; `prefers-reduced-motion` disables disc/wave animations (the lib also respects it).
- Known limits: neumorphism edges are intentionally low-contrast, so state is always duplicated in text/icon/ARIA, and the page avoids dense tables/long prose; smallest secondary labels are 9.5–10.5px (decorative eyebrows, ETA, footers). Standalone status colour and gauge meaning are not the only cues (`aria-label`s / values present).

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏宽度（`--side-w`，180px–35%）；≤1100px 堆叠布局时分隔条隐藏。持久化键 `atlas-split:neumorphism`。
