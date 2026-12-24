# Spatial UI — "Aurora" workspace

A single-page spatial-computing workspace: floating liquid-glass windows over a live WebGL aurora/star field,
depth-tilted side panels, pointer parallax and gaze-style hover lift. Self-contained, opens over `file://`, no build step at runtime.

## Reference research (actually opened and inspected)

1. **Apple — visionOS** <https://developer.apple.com/visionos/> (fetched 200, 1440×900 screenshot reviewed)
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

- `preview.png` — 1440×900 via
  `/usr/bin/chromium --headless=new --no-sandbox --hide-scrollbars --allow-file-access-from-files --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --window-size=1440,900 --virtual-time-budget=10000 --screenshot=preview.png file://…/index.html` (reviewed with `read_image`).
  Plain headless without SwiftShader flags has no WebGL context (environment limitation), so the flags above were used.
- `mobile.png` — 390×844 true 390 viewport (Chromium via browser MCP; real 390 because CLI `--window-size=390` reports a 500px layout width).
- Overflow: `scrollWidth/innerWidth` = `1440/1440` on desktop, `390/390` at 390 (no horizontal overflow); mobile scroll height 1740px with all five windows stacked, dock fixed at the bottom.
- Interaction smoke test (real browser, `evaluate_script`): play=true → next "Glass Horizon" → env=dusk → close controls (`is-closed=true`, dock `is-off=true`) → reopen (`opacity=1`, focused) → library "Neon Rain · 08:30 · volumetric clip" → toggle label "Offline" → brightness "120% / brightness(1.2)" → seek works → `webgl2: true`.
- Network: 7/7 requests 200 (index.html, tailwind.css, three.min.js, gsap.min.js, lucide.min.js, inline SVG noise data URI, InterVariable.woff2); no 404s. No page console errors (only the browser-level SwiftShader deprecation warning in the MCP run).
- Not verified: Firefox/Safari rendering, physical touch gestures, real device performance.

## Files

`index.html`, `tailwind.css`, `tailwind.input.css`, `vendor/three.min.js`, `vendor/gsap.min.js`, `vendor/lucide.min.js`,
`fonts/InterVariable.woff2`, `preview.png` (1440×900), `mobile.png` (390×844), `notes.md`.
