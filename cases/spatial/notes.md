# Spatial UI — "Aurora" workspace

A single-page spatial-computing workspace: floating liquid-glass windows over a live WebGL aurora/star field,
depth-tilted side panels, pointer parallax and gaze-style hover lift. Self-contained, opens over `file://`, no build step at runtime.

## Reference research (actually opened and inspected)

1. **Apple — visionOS** <https://developer.apple.com/visionos/> (fetched 200, 1440×900 screenshot reviewed, evidence: `refs/ref-apple-visionos.png`)
   - Real-room environment (living room) with app tiles floating at several depths; strong sense of parallax.
   - Oversized centered white headline with SF-style type; frosted translucent tile surfaces; soft light bloom; small page dots.
2. **100 CSS Designs — Spatial UI live demo** <https://mmrahmanbappi.github.io/100-css-designs/08-3d-depth/078-spatial-ui/demo.html> (fetched 200, screenshot + CSS reviewed)
   - Glass window: `border-radius: 30px`, `backdrop-filter: blur(40px) saturate(160%)`,
     `box-shadow: inset 0 1px 0 rgba(255,255,255,.4), inset 0 0 0 1px rgba(255,255,255,.12), 0 30px 60px rgba(0,0,0,.25)`.
   - Side windows angled in depth: `perspective: 1400px`, `.side { translateZ(-120px) rotateY(18deg) }`.
   - Floating pill toolbar with `translateZ(60px)` + `blur(30px)`; white active pill on a dark glass track.
3. A search hit for CodeFronts' visionOS glass navbar (`codefronts.com`, returned 403 to curl) was not used as a visual reference.

The page reuses only the style language (frosted glass, specular rim, depth planes, pill chrome); no Apple assets, logos or copy.

## Style mapping

- Dark blue/violet environment gradient (body fallback + WebGL shader), teal accent `#67E8F9`.
- Windows: 26px radius, `blur(34px) saturate(175%)`, 1px translucent border, inset top highlight + specular gradient, deep soft shadow.
- Depth: CSS grid stage; weather/controls `translateZ(-70px) rotateY(±11deg)`, library/ambience `translateZ(-110px) rotateY(±9deg)`,
  focused window lifts to `translateZ(56px)` and flattens; hover straightens to `2deg`; all windows float slowly.
- Pointer parallax: Three.js camera drifts with the pointer, star layers shift, `.space` rotates up to ±4.5° / ±3°.
- Environment themes (Aurora / Deep Space / Dusk) swap shader colours, body gradient and accent via `html[data-env]`.
- Typography: `SF Pro Display` first in the stack with local Inter Variable fallback.

## Themes

- **Dark is the primary look** (`preview.png`, `preview-dark.png`): the aurora sky, dark glass windows and pale ink
  labels come from the two references above (Apple's visionOS page shows app tiles over a dim room; the 100 CSS
  Designs spatial demo shows dark frosted glass with white hairline borders).
- **Light** (`preview-light.png`) keeps the same component structure and token set, only the roles flip. It is the
  visionOS light-room presentation from reference 1: a pale pastel sky behind white frosted glass, dark ink labels
  (`--ink: #111838`), darker hairline borders (`--stroke: rgba(17,24,56,.16)`), dark-tinted control fills and
  softer blue shadows (`--shadow-rgb: 44,64,120`). The three environments get lighter body gradients and
  light-adjusted accent values (`#0e9fb8` / `#2563eb` / `#c8486a`) so active states stay legible on glass.
- One shared token set drives both: `--ink` / `--ink-rgb` (all text and control tints that were hard-coded white),
  `--stroke` / `--stroke-hi`, `--muted`, `--shadow-rgb`, `--vignette`, `--bg-base` and `--accent*`. Glass surface
  gradients and specular highlights stay white in both themes (that is the material itself).
- The Three.js shader takes a `uLight` uniform: the dark additive aurora is replaced in light mode by a pale sky
  base that mixes toward the ribbon colours, and the star/bokeh colours switch to dark blue. The verifier's
  `prefers-color-scheme` check and the toggle+reload test pass for both schemes.
- Theme contract: `<html data-theme="light|dark">`, headline script resolving stored `atlas-theme:spatial` first
  then `prefers-color-scheme` (dark primary fallback), `html[data-theme="dark"]` for the dark palette and a visible
  sun/moon button (`data-theme-toggle`) in the top-right status pill.

## Libraries (vendored locally; all returned HTTP 200 when fetched)

| File | Library | Source |
|---|---|---|
| `vendor/three.min.js` | Three.js 0.147.0 (UMD, classic script) | `https://unpkg.com/three@0.147.0/build/three.min.js` |
| `vendor/gsap.min.js` | GSAP 3.12.5 | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` |
| `vendor/lucide.min.js` | Lucide 0.469.0 | `https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js` |
| `tailwind.css` | Tailwind CSS 3.4.16 (compiled once) | `npx tailwindcss@3.4.16 -i tailwind.input.css -o tailwind.css --content "./index.html" --minify` |
| `fonts/InterVariable.woff2` | Inter Variable | `https://rsms.me/inter/font-files/InterVariable.woff2` |

- Three.js drives the background (GLSL fBm aurora plane, 900 additive stars, 26 bokeh points); classic UMD scripts keep `file://` working (ES modules are blocked there).
- Lucide renders every UI icon (`<i data-lucide="…">` + `lucide.createIcons()`); no hand-drawn SVG icons.
- GSAP runs the window close fade (with a timeout fallback); reopen/entrance use CSS animations.
- Tailwind utilities actually used: `hidden`, `sm:inline`, `md:inline`, `whitespace-nowrap`, `truncate`.
- No runtime CDN requests; `index.html` contains zero `http(s)` references.

## Page structure

- `#bg` — fixed WebGL canvas (aurora ribbons + star/depth field), `.grain` film grain, `.vignette`.
- `.topnav` — brand pill ("Aurora · Spatial"), view tabs (Space / Library / Environment), live clock + date pill.
- `.space` — 1180px 3-column grid:
  - Weather (city, 21°, 5-hour bar forecast)
  - Now Playing (album art, title/artist/album, waveform, seek, transport, up-next queue) — spans 2 rows, focused by default
  - Control Center (4 toggle tiles + Brightness / Volume sliders)
  - Spatial Library (4 gradient memory tiles + live caption)
  - Environment (Aurora / Deep Space / Dusk)
- `.dock` — fixed glass pill with 5 window buttons; clicking focuses or reopens; closed windows dim their dock button.

## Interactions

1. Music: play/pause (waveform + orbiting art ring animate, icon swaps, timeline advances), prev/next, queue row click, click- or arrow-key seek, shuffle/repeat toggles.
2. Windows: click to focus (lift + accent rim, nav tabs follow), close via ×, reopen/focus via dock or nav (mobile scrolls the window into view).
3. Environment: three themes retint WebGL uniforms, body gradient and accent.
4. Control Center: toggles flip state/labels; brightness slider filters the canvas (`brightness()`), volume slider updates its readout.
5. Library: tile selection updates the caption + active outline.
6. Pointer parallax / hover lift; live clock (20s refresh).

## Acceptance

- `preview.png` — 1440×900 dark (primary) via
  `/usr/bin/chromium --headless=new --no-sandbox --hide-scrollbars --allow-file-access-from-files --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --window-size=1440,900 --virtual-time-budget=10000 --screenshot=preview.png file://…/index.html` (reviewed with `read_image`).
  Plain headless without SwiftShader flags has no WebGL context (environment limitation), so the flags above were used.
- `preview-light.png` / `preview-dark.png` — 1440×900 in each theme; `preview-390.png` — 390×844 light (all
  regenerated with `/tmp/atlas-tools/shot.mjs`; reviewed with `read_image`).
- Overflow: `node /tmp/atlas-tools/verify.mjs spatial` passes at 1440/1280/1024/768/390/360 (no horizontal
  overflow, zero console errors); mobile stacks all five windows with the dock fixed at the bottom.
- Theme: light and dark computed backgrounds differ, toggle flips `data-theme`, stored value survives a reload.
- Interaction smoke test (real browser, `evaluate_script`): play=true → next "Glass Horizon" → env=dusk → close controls (`is-closed=true`, dock `is-off=true`) → reopen (`opacity=1`, focused) → library "Neon Rain · 08:30 · volumetric clip" → toggle label "Offline" → brightness "120% / brightness(1.2)" → seek works → `webgl2: true`.
- Network: 7/7 requests 200 (index.html, tailwind.css, three.min.js, gsap.min.js, lucide.min.js, inline SVG noise data URI, InterVariable.woff2); no 404s. No page console errors (only the browser-level SwiftShader deprecation warning in the MCP run).
- Not verified: Firefox/Safari rendering, physical touch gestures, real device performance.

## Files

`index.html`, `tailwind.css`, `tailwind.input.css`, `vendor/three.min.js`, `vendor/gsap.min.js`, `vendor/lucide.min.js`,
`fonts/InterVariable.woff2`, `preview.png` (1440×900 dark), `preview-light.png`, `preview-dark.png`,
`preview-390.png` (390×844), `notes.md`.
