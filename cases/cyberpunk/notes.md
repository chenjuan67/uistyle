# cyberpunk — NIGHTLINE city airspace HUD

## References checked (not from memory)
Evidence screenshots: `refs/ref-cyberpunk-net.png`, `refs/ref-augmented-ui.png` (captured 2026-12-24).
- https://www.cyberpunk.net/us/en/ — fetched HTML + 1440×900 Chromium headless screenshot. Observed:
  fluorescent-yellow/near-black key art, angled/cut-corner nav and buy button, dark modal panel with
  1px yellow border, cyan-outlined news cards, monospace micro-labels such as `/// NEWS.MODULE_HIGHLIGHT`
  and `20.12.2026`, heavy condensed display type, saturated magenta/red secondary accents.
- https://augmented-ui.com/ — fetched HTML/CSS + screenshot. Observed: faint square grid background,
  clipped-corner panels, layered gradient border via `--aug-border-all` / `--aug-border-bg`, glow.
- https://skylinecloud.ai/Blog/cyberpunk-fui-dashboard — fetched HTML. Observed tokens: near-black
  `#04060c`, neon cyan `#00f5ff`, violet `#bd00ff`, Orbitron + JetBrains Mono, CRT scanlines, vignette,
  sweeping radar beam, node/blip telemetry.

Style language reused (no logos or copy): near-black grid/scanline ground, cyan `#00E5FF` primary and
magenta `#FF2BD6` alert accents, Orbitron display + JetBrains Mono data type, cut corners, glowing 1px
augmented borders, radar/waveform/ring instruments, dense mono readouts.

## Libraries (all vendored, no runtime network)
| Library | Version | Local path |
|---|---|---|
| augmented-ui | 2.0.0 | `vendor/augmented-ui.min.css` |
| GSAP | 3.12.5 | `vendor/gsap.min.js` |
| Orbitron (fontsource) | 5.0.19 | `vendor/fonts/orbitron-{500,700,900}.woff2`, `vendor/fonts.css` |
| JetBrains Mono (fontsource) | 5.0.19 | `vendor/fonts/jetbrains-mono-{400,500,700}.woff2`, `vendor/fonts.css` |
| Phosphor Icons (web) | 2.1.1 | `vendor/phosphor/regular.css`, `vendor/phosphor/Phosphor.woff2` |

All fetched from jsDelivr (HTTP 200 checked at download); Phosphor `@font-face` trimmed to the single
local woff2. Icons are Phosphor classes (`ph ph-*`); no hand-written SVG icons.

## Page — "NIGHTLINE // NOCTIS-7 城市空域管制" (fictional product)
Single static `index.html` (inline CSS/JS, opens from `file://`):
- Sticky top bar: brand mark, 4-module nav (空域管制 / 电网调度 / 轨道物流 / 通信链路), live clock, link pill.
- Left rail: module switcher with load bars + sector node status + terminal footer.
- Centre: live telemetry panel — primary readout, 3 stat cells, mini bars, canvas radar (sweep, rings,
  ticks, blips, target labels), 3 conic-gradient ring gauges, 8-channel sector bar stack, dual-line
  canvas waveform; below: sector distribution panel + active alerts panel.
- Right: comms log (auto stream, latest 9 lines) and scan-sequence panel (progress bar + 4 steps + result).
- Bottom marquee ticker.
Interactions: module switching (nav + rail, GSAP number/gauge/bar/sector tweens, radar blips swap),
active scan sequence (2.5s GSAP timeline, progress, step ticks, log lines, radar pulse), fault injection
toggle (accent → magenta, warning banner, jitter on readout, glitch flash, revert), pointer parallax
(radar/gauges/background grid via gsap.quickTo), live clock.

## Verification (Chromium headless, file://)
- `preview.png` 1440×900, `preview-390.png` 390×844 (virtual-time-budget 5000, checked visually).
- CDP run: scrollWidth 1440 == innerWidth 1440; at 390 scrollWidth 390 == innerWidth 390; hero stage
  starts at y≈149 before rail (mobile reorders stage → rail → side); no element except decorative
  fixed grid exceeds the viewport.
- Fonts loaded: Orbitron, JetBrains Mono, Phosphor all `document.fonts.check` true; augmented-ui
  border `::after` renders (content `""`, gradient background), clip-path corner cuts applied.
- Console errors 0, exceptions 0, failed requests 0, HTTP ≥400 responses 0.
- Interaction checks: module switch → 动力电网 / GRID_DISPATCH / 61.2 / 6 sector rows; scan → COMPLETE,
  100%, 4/4 steps; fault toggle → body.fault, banner shown, button 恢复运行, radarMode SWEEP · FAULT;
  off → clean, readout restored; scan disabled state restored.
- Note: in `--virtual-time-budget` screenshots rAF does not advance, so the boot frame of both canvases
  is drawn synchronously; in a normal browser rAF animates sweep/waveform/parallax.

## Theme

Single-polarity by design: neon HUD on a near-black canvas has no light variant, so the page ships
dark only and offers no light/dark toggle. Screenshots: `preview.png` and `preview-390.png` (dark).

## 可调分栏（2026-12-25）

桌面分栏可调：左侧模块栏（`--rail-w`，200px–32%）与右侧通信栏（`--side-w`，240px–38%）；≤1280px 右栏移到主区下方时隐藏其分隔条，≤860px 单列布局隐藏全部分隔条。持久化键 `atlas-split:cyberpunk`。
