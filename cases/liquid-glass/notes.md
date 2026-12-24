# liquid-glass — Liquid Glass (Apple 2025 material)

Case directory `ui-style-atlas/cases/liquid-glass/`. Fictional product **Prism — Spatial Player** (music lock-screen / control-centre style UI). No Apple assets, logos, SF Symbols or copy are reused; wallpapers and album covers are self-authored SVGs.

## Reference check (2026-12-24)

| Source | How checked | What was observed |
| --- | --- | --- |
| Apple HIG · Materials — https://developer.apple.com/design/human-interface-guidelines/materials | page screenshot `refs/apple-hig-materials.png`; Markdown endpoint `materials.md` fetched (`refs/hig-materials.md`) | Liquid Glass is "a distinct functional layer for controls and navigation elements … floats above the content layer"; regular vs clear variants; reduce-transparency / increase-contrast adapt the look; "use Liquid Glass effects sparingly"; recommend standard materials for content layers. Drove the design rule: glass only on toolbar, dock, now-playing controls, appearance/queue panels and Control Centre — album art and thumbnails stay opaque. |
| Apple Developer — https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass | page 200; doc JSON retrieved (`https://developer.apple.com/tutorials/data/documentation/technologyoverviews/adopting-liquid-glass.json`, 151 KB) | "a new dynamic material called Liquid Glass, which combines the optical properties of glass with a sense of fluidity. This material forms a distinct functional layer for controls and navigation elements … adapting in response to a variety of factors to help bring focus to the underlying content." Also confirms system components adopt it automatically. (Note: the HIG route `…/human-interface-guidelines/liquid-glass` returns 404, so it is not cited; the HIG `materials` page above is the authoritative HIG source.) |
| liquid-glass-react demo — https://liquid-glass.maxrovensky.com/ | headless Chromium screenshot `refs/liquid-glass-react-demo.png` | Real web reproduction: rounded card over a photo; visible edge displacement / lensing (rails bend near the rim), frosted center, white rim highlight, shadow; live sliders for refraction mode, displacement scale, blur, saturation; Chromium-only edge refraction. Source: https://github.com/rdev/liquid-glass-react |

Observed trait → how the page reproduces it:

- **Lensing / refraction** — liquid-glass-react computes an SVG `feImage` displacement map per element and applies `filter: url(#id)` plus `backdrop-filter: blur() saturate(168%)` to the glass surface. Sliders map to `displacementScale` (0–120) and `blurAmount`.
- **Specular rim + inner shadow** — library box-shadow overridden with `inset 0 1px 0 rgba(255,255,255,.6)` etc., 1px `rgba(255,255,255,.34)` border, plus a `.glass::before` top-rim / side catch-light gradient and a soft scrim for legibility.
- **Pill controls, floating layer** — 999px pills for toolbar pills, segmented control, dock and switches; 34–40px radii for the floating panels; 24–26px for cover art; all floating above a full-bleed vivid wallpaper.
- **Fluid deformation** — library pointer elasticity (`elasticity: 0.12`, directional stretch toward the cursor) and GSAP tweens for cover changes and Control Centre enter/exit; animated equaliser bars and Live dot.
- **Adaptive tint / fallbacks** — `@supports` solid-surface fallback, `prefers-reduced-transparency`, `prefers-reduced-motion`, and an in-panel **Reduce transparency** switch that removes the backdrop layers and switches glass to `rgba(34,25,68,.92)` (the manual equivalent of Apple's accessibility tint).

## Themes — light (default) and dark (2026-12-24)

- **Contract** — `<html lang="en" data-theme="light">` is the source of truth. The `<head>` inline script resolves the theme before first paint: `localStorage["atlas-theme:liquid-glass"]` first, else `matchMedia('(prefers-color-scheme: dark)')`. `src/App.jsx` adds a visible `[data-theme-toggle]` square glass icon button to the toolbar actions (moon-star in light → switch to dark; sun in dark → switch to light), with `aria-label` / `title` that name the target theme; it writes `data-theme`, stores the choice and updates React state (`vendor/app.js` was rebuilt with `node src/build.mjs` after `npm install`).
- **One token set** — `vendor/styles.css` now declares ~80 role variables in `:root` (light) and re-declares the same list in `html[data-theme="dark"]`; component rules use only `var(--…)`. Roles include page/text (`--page-bg`, `--text`, `--text-soft`, `--text-faint`, `--muted`, `--focus`), glass surface (`--hair`, `--glass-a/b/c`, `--glass-rim-top/bottom`, `--glass-drop`, `--glass-drop-sm`), specular rim (`--rim-strong/soft/side`), controls (`--control-color/strong`, `--control-hover/active/active-ring`, `--row-*`, `--tile-*`), sliders/switches (`--rail*`, `--knob*`, `--switch-*`, `--seg-*`), play button (`--play-*`), cover gloss (`--cover-*`), wallpaper scrim (`--scrim-*`), Control Centre scrim (`--cc-scrim-*`), fallbacks (`--solid-glass`, `--fallback-glass`), and fixed brand accents (`--mark-*`, `--avatar-*`, `--gold`, `--live`, `--grain-opacity`). No component rule hard-codes a hex/rgba any more.
- **How the palettes were derived** — the original page was dark only; that dark palette is the HIG/liquid-glass-react-derived reference look and was kept: white ink `#fff`, glass tinted white at 12 % / 5 % / 3 % over the vivid wallpaper, white specular rim and 1 px `rgba(255,255,255,.34)` hairline, deep indigo drop shadow, white play button with dark icon, dark Control Centre scrim (`--cc-scrim-*`), solid fallback `rgba(34,25,68,.92)`. The **light** palette was derived by flipping the same roles per Apple's light-material behaviour: frosted white glass 66 % / 48 % / 40 %, dark ink `#1b1238` with `rgba(27,18,56,.72)` muted text, 1 px white hairline + bright white rim, soft indigo shadows at 30 % / 14 %, dark play button `#2b1e5e → #1b1238` with white glyph, white-tinted scrim (5 % → 40 %) so the wallpaper stays vivid, dark Control Centre selections (`--seg-on-bg #1b1238`), white-tinted `--solid-glass` fallback, and darker notification/live accents (`#c98a12`, `#1f8a4c`) that read on light glass. Both keep the wallpaper, lensing refractions, pill geometry and the floating glass layer.
- **References checked for the dark/light materials** — Apple HIG · Materials (https://developer.apple.com/design/human-interface-guidelines/materials, local copy `refs/hig-materials.md`): the regular Liquid Glass variant *appears darker when there is a dark background beneath it*, and the clear variant over bright content takes an extra **dark dimming layer of ~35 %**; vibrant system colours are recommended for labels over materials (the `~dark` illustration URLs are in the saved Markdown). Those statements drove the dark glass tint/rim strengths and the darker scrim in dark, and the light mode's white-glass + dark-ink pairing. liquid-glass-react demo (https://liquid-glass.maxrovensky.com/, `refs/liquid-glass-react-demo.png`) is the dark card-over-photo reference; the existing dark state screenshots in `refs/` were captured from that palette and stay valid. No new dark reference screenshot was taken for the light theme; the light palette was verified numerically and visually in `preview-light.png`.

## Libraries and local assets

| Library | Version / license | Local path |
| --- | --- | --- |
| liquid-glass-react | 1.1.1, MIT (npm), peer React ≥19 | bundled into `vendor/app.js` |
| React / React DOM | 19.3.1, MIT | bundled into `vendor/app.js` |
| lucide-react | 1.96.0, ISC | bundled into `vendor/app.js` — every icon (play, skip, heart, sliders, wifi, dock icons…) comes from Lucide; no hand-drawn UI SVG icons |
| GSAP | 3.15.1, standard license | bundled into `vendor/app.js` |
| Inter (400/500/600/700 woff2, OFL) | via jsDelivr `@fontsource/inter@5.2.5` | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2` |
| esbuild | 0.28.2 (dev-time only) | `src/build.mjs` → `vendor/app.js` |

Build (not needed to view): `cd cases/liquid-glass && npm install && node src/build.mjs` after editing `src/App.jsx`. Everything the page loads is local and relative, so `file://` works offline. Runtime loads: `index.html`, `vendor/styles.css`, `vendor/app.js`, the Inter faces used (400/500/600 loaded; 700 is vendored but unused), 2 wallpapers, 3 covers, favicon — all local, no failed requests. The 2026-12-24 theme change edited `index.html` (head resolver/meta), `src/App.jsx` (theme state + toolbar button) and `vendor/styles.css` (token blocks), then rebuilt `vendor/app.js`.

## Page structure

1. **Stage** — two fixed SVG wallpapers (`assets/wallpaper-dusk.svg`, `wallpaper-tide.svg`) cross-faded by opacity, a darkening scrim and a fine grain layer.
2. **Toolbar** (3 floating glass pills) — brand mark "Prism / Spatial player"; centre case label "Liquid Glass / Apple 2025 material"; actions: search, notifications (dot), Control Centre (toggles sheet), theme toggle (`[data-theme-toggle]`, moon/sun icon-button), gradient avatar.
3. **Now Playing glass panel** (desktop 640×616) — eyebrow, favourite toggle, 280px cover art, title/artist·album, seek rail + range, shuffle / previous / play-pause / next / repeat.
4. **Side column** — **Appearance** glass panel (Refraction slider → `displacementScale`, Frost slider → `blurAmount`, Backdrop segmented Dusk/Tide, Reduce transparency switch) and **Up next** glass panel (3 tappable queue rows, equaliser indicator on the current track).
5. **Dock** — glass pill with 5 Lucide icon buttons (Home / Listen / Radio / Library / Settings); fixed bottom on desktop, in document flow below 900px.
6. **Control Centre** — scrim + right-hand glass sheet (372×544): Wi-Fi / Focus / AirPlay switch rows with live sub-labels, brightness and volume sliders, mini now-playing with play/pause, footer note. Esc, scrim or X closes with a GSAP exit.

Responsive: ≥1181px two-column grid; ≤1180px one column, side panels side-by-side; ≤900px mobile stack (390px: 362px panels, in-flow dock, sheet 370×540 at 10px insets); ≤380px compact toolbar.

## Interactions (all exercised through CDP)

Light / dark theme toggle (flips `html[data-theme]`, swaps moon/sun, persists `atlas-theme:liquid-glass`) · play/pause with 250ms progress clock and auto-advance at track end · previous/next track (cover, title, duration, favourite reset; GSAP cover transition) · seek range + custom rail/knob · queue row click plays that track (toggles when current) · refraction & frost sliders update all glass surfaces live · Dusk/Tide wallpaper crossfade · Reduce transparency switch · Control Centre open/close (button, scrim, X, Escape) · Wi-Fi/Focus/AirPlay switches with sub-label updates · brightness/volume sliders · Control Centre mini play/pause · dock navigation state.

## Verification (Chromium headless + CDP device emulation)

`--window-size=390` is unreliable here because Chromium enforces a ~500px minimum window width, so the final checks used Chrome DevTools Protocol with `Emulation.setDeviceMetricsOverride` (a throwaway node script; outputs in `refs/`). The theme/responsive checks below (2026-12-24) use the shared Playwright tooling (`/tmp/atlas-tools/verify.mjs`, `/tmp/atlas-tools/shot.mjs`).

- `preview.png` — 1440×900, light theme (default/primary), fresh load from `file://`; `preview-light.png` — same in light; `preview-dark.png` — same in dark; `preview-390.png` — 390×844 light. (`mobile-390.png` was the old dark-only mobile shot and has been removed; `refs/ui-mobile-full.png` remains as the full-page state capture.)
- `refs/ui-playing-tidal.png`, `refs/ui-max-refraction-tide.png`, `refs/ui-control-centre.png`, `refs/ui-mobile-control-centre.png` — interaction states.
- Layout: `scrollWidth === innerWidth` at 1440, 1280, 1024, 768, 390 and 360 in the shared verifier; bounding-box scans find no element extending past the viewport. 390 slots measured 362×500 (player), 362×380 (appearance), 362×256 (queue), 362×62 (dock); Control Centre at 390 is 370×540 fully inside the viewport. The new toolbar theme button fits inside the action pill (4 icon buttons + avatar) at 390/360.
- Theme: `prefers-color-scheme: light|dark` gives `data-theme="light"`/`"dark"`; the toggle flips it, and the choice survives a reload via `localStorage["atlas-theme:liquid-glass"]`. Body background differs (`rgb(232,227,247)` light vs `rgb(18,13,51)` dark).
- Console / network: 0 console messages, 0 exceptions, 0 log entries, 0 failed requests; all local resources loaded (no 404s). Computed `.glass__warp` backdrop-filter `blur(5.9136px) saturate(1.68)` with `filter: url("#_r_0_")` — displacement refraction active (7 glass surfaces).
- Interactions observed: play → aria-label "Pause", time 0:46 → 0:47, fill 22.08%; next → "Tidal Memory", cover swaps, 0:01 / 3:07; seek 120 → 2:01; refraction 120 + frost 100 → label 120 / 100%, `feDisplacementMap scale=-120`, backdrop blur 5.91 → 8.96px; Tide → dusk opacity 0 / tide opacity 1, aria-pressed Tide true; Reduce transparency → `.stage.is-reduced`, checked true, `.glass__warp` display none, glass background `rgba(34, 25, 68, 0.92)`; Control Centre opens at 1036,96 372×544 with 3 toggle rows and 2 sliders; Wi-Fi toggle → false "Off"; Escape closes; dock Radio selected; queue click → Velvet Orbit.

## Known limits

- SVG `url()` refraction inside `backdrop-filter` only renders in Chromium-based browsers; Firefox/Safari get the library's blur + saturate branch (still a translucent glass look, without lensing). The `.glass::before` highlights, borders and shadows are pure CSS and work everywhere.
- SF Pro is not redistributable — Inter is the fallback after `SF Pro Display` in the font stack (same trade-off as the atlas' other Apple cases).
- The Appearance panel's refraction/frost controls are a showcase affordance rather than a real product setting.
- Liquid-glass-react's decorative rim spans are hidden via CSS (`.glass-slot > span[style*="mix-blend-mode"]`) because they size from a one-time measurement; the page draws its own rim highlights.
- The light theme was verified with computed values and screenshots; the existing `refs/` captures are all dark-theme states, so there is no separate light-theme reference/state screenshot yet. The theme toggle is wired in `vendor/app.js`, so it needs a rebuild after editing `src/App.jsx`; the page still requires JavaScript to render.
