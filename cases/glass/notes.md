# Glass — Glassmorphism case (Prism music streaming)

Live case for style `glass` from `ui-style-atlas/index.html`. Single static page, no build step, opens over `file://`.

## References checked (live, not just concept)

| Site | What was verified | Evidence |
|---|---|---|
| Hype4 Academy — Glassmorphism generator `https://hype4.academy/tools/glassmorphism-generator` | Production CSS has `backdrop-filter: blur(20px) saturate(1.2)` on the settings panel; the panel shows `background: rgba(255,255,255,0.15)` over a dark, high-contrast 3D-object scene; thin light edge, 16px radius, white text. | `refs/ref-hype4.png`, curl of page HTML (`backdrop-filter` ×5) — 2026-12-24 |
| Tomorrow.io `https://www.tomorrow.io/` | Live nav bar uses `backdrop-filter: blur(16px) saturate(180%)` over a full-bleed Earth/satellite image. | `refs/ref-tomorrow.png`, curl of homepage CSS |
| Clerk `https://clerk.com/` | 25 `backdrop-filter` rules in production CSS (mostly 1–10 px) on pill controls/tabs — glass at component scale, not just hero cards. | `refs/ref-clerk.png` |

Observed style traits taken from the references + the atlas `glass` record: saturated multi-colour backdrop (orange/pink/purple/blue), translucent white fill (`rgba(255,255,255,.06–.24)`), `backdrop-filter: blur(24px) saturate(170%)` (18px on mobile), 1px `rgba(255,255,255,.3)` stroke, inset 1px top highlight, soft top-left radial sheen, white text with muted `rgba(255,255,255,.6–.75)` secondary, 16–28px radii, Inter, depth via transparency/blur rather than heavy shadows.

## Themes (light + dark)

- `html[data-theme="light|dark"]` is the single source of truth. An inline script in `<head>` reads
  `localStorage.atlas-theme:glass` first, else `prefers-color-scheme: dark`. The sun/moon button in
  the glass nav (`data-theme-toggle`, always visible) flips it and writes the same key.
- One variable set drives both themes: `--ink-rgb` (text/icons), `--fill-rgb` + `--fill-k` (translucent
  glass fill and sheen, white alpha scaled up on the light stage), `--line-rgb` + `--line-k` (strokes
  and hairlines), `--glow-rgb`/`--glow-k` (inset highlights and glows), `--shade-rgb`/`--shade-k`
  (drop shadows), plus `--glass-fill`, `--glass-strong`, `--glass-stroke`, `--stage-*`, `--mesh`,
  `--blob-k`, `--grad-*`, `--trend-*`, `--inv-bg`/`--inv-fg` (inverse solid controls) and
  `--modal-scrim`. The dark block under `html[data-theme="dark"]` re-declares the same variables;
  no component rule is duplicated.
- Light derivation (light glass on a light backdrop): the bright pastel stage (`--stage-1..3`
  lavender/blue/peach, blobs at 0.5 opacity, dark hairline mesh) keeps the saturated multi-colour
  backdrop but lifts it; glass fills become white at .34–.62 with a dark hairline stroke
  (`rgba(23,27,51,.18)`), text flips to ink `rgb(23,27,51)`, secondary text keeps the authored alpha
  values over ink, primary buttons/tabs/play switch to a dark inverse (`--inv-bg #171b33`), and the
  gradient headline runs dark ink with orange/pink/blue accents. Cover art, vinyl, play-button glow
  and brand mark stay unchanged in both themes, as they are the "objects behind the glass".
- Dark derivation (the original case palette): unchanged values kept as `html[data-theme="dark"]` —
  `--ink-rgb 255,255,255`, glass `rgba(255,255,255,.17→.06)` with `.30` stroke, night stage
  `#111428→#0a0c18`, blobs at authored opacity, white glow, `#fff` inverse controls.
- Reference check for the two themes (2026-12-24):
  - Dark: Hype4 glassmorphism generator in `prefers-color-scheme: dark` — the settings glass panel still
    renders `background: rgba(255,255,255,0.15)` + `backdrop-filter: blur(20px)` over a dark high-contrast
    scene, with white text (screenshot `refs/ref-hype4-dark.png`); Tomorrow.io / Clerk dark rules from
    the first reference pass still inform the blur values.
  - Light: Clerk homepage in light scheme — `rgb(247,247,248)` page, translucent light glass nav pill and
    tab pill with dark ink text and hairline borders (`refs/ref-clerk.png`); confirms white glass fills
    over a light backdrop need larger alpha and dark strokes rather than darker surfaces.
- Checked in Chromium: body background `rgb(238,241,255)` light → `rgb(11,14,28)` dark, glass stroke
  `rgba(23,27,51,0.18)` → `rgba(255,255,255,0.3)`, toggle persists via `atlas-theme:glass`.

## Libraries (all vendored locally, downloaded 2026-12-24, each HTTP 200)

| Library | Version / file | Local path |
|---|---|---|
| Tailwind CSS Play CDN build | 3.4.17 | `vendor/tailwindcss.js` |
| vanilla-tilt.js | 1.8.1 | `vendor/vanilla-tilt.min.js` |
| Lucide icons (UMD) | 0.468.0 | `vendor/lucide.min.js` |
| Inter (latin, 400/500/600/700) | v18 woff2 | inlined as base64 `@font-face` data URIs in `index.html` — `file://` blocks cross-origin font loads, so no font files remain on disk |

No runtime network requests: icons are Lucide UMD (`lucide.createIcons`), 3D tilt via vanilla-tilt, Tailwind utilities generated at runtime from the local file. Brand mark and cover art are CSS gradients only (no copied brand assets).

## Page structure

- Fixed backdrop layer: animated saturated blobs driven by CSS vars (`#ffb347/#ff3d81/#8b5cf6/#2f6bff/#22d3ee`), fine grid, outline rings, floating glass shard, grain — palette switchable via 3 conic swatches.
- Sticky glass nav pill (logo, anchor links, palette swatches, trial CTA; mobile drawer menu ≤1024px).
- Hero: "Sound, refracted." + glass **Now Playing** card (tilt, spinning vinyl, animated waveform, seekable progress, play/pause, prev/next, shuffle, repeat, volume). Player state is shared with the rest of the page.
- 4-cell glass stats strip.
- "Made for you": 4 tilt-enabled glass playlist cards (CSS cover art), click loads them into the player + shows a glass toast.
- Charts: glass panel with role=tablist (Global / Indie / Electronic, arrow-key navigable), search filter over title+artist, empty state, "Play top track".
- Lossless: glass feature list + tilted pricing glass card (opens trial modal).
- Glass trial modal (email form → success state, Esc/backdrop/close, focus management), footer, toast.
- Responsive: 390px stacks hero → player → stats 2×2 → single-column cards → mobile chart rows (rank/art/trend/duration adapt, plays column only ≥768px).

## Acceptance

- Shared `shot.mjs` (Chromium 159 headless, `file://`): `preview.png` (1440×900 light, primary),
  `preview-light.png` (1440×900 light), `preview-dark.png` (1440×900 dark), `preview-390.png` (390×844 light).
- Theme run: `prefers-color-scheme` light/dark gives `data-theme=light/dark`; the nav toggle flips it,
  writes `atlas-theme:glass`, and survives a reload; zero console errors in both themes at all widths.
- Visual review of light and dark for the first screen, discover/charts, lossless/pricing and footer.
- Console after fixes: only Tailwind's expected "should not be used in production" notice; no missing resources or script errors.
- 390px layout measured inside an iframe: `innerWidth=390`, `scrollWidth=380` (10px scrollbar), 0 elements crossing the right edge; h1 43.2px; nav 348px wide.
- Interaction self-test (injected script, DOM assertions): tab switch → 6 electronic rows + `aria-selected=true`; search "zzz" → empty state + list hidden; search "neon" → 1 row; palette → `body[data-palette=tidal]`; playlist click → now playing "Afterglow Radio", art-ember; next/prev → Pulse Theory / Neon Cartography; play toggle → paused class + `aria-pressed=false`; modal open → form submit → success panel + echo; Escape closes; 31 icon placeholders all replaced (`i[data-lucide]` remaining = 0); 5 tilt instances initialised.
- Visual review of all sections: header/hero (`preview.png`), discover + charts (`refs` separate state captures), lossless + footer (full-page pass), tidal/bloom palettes, modal and mobile menu.
- Known limits: Play CDN build is a runtime style generator (fine for a case, not for production); Tailwind re-scans DOM after dynamic track rows; progress time advances in the headless capture because virtual time ticks the simulated player.
