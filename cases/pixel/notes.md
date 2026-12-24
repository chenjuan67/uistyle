# pixel — PIXEL QUEST arcade site

## Reference checked (not from memory)
- https://nostalgic-css.github.io/NES.css/ — NES.css official demo. Fetched HTML + 1440×900 Chromium headless screenshot (`refs/nescss-demo.png`). Observed: Press Start 2P everywhere; zero border-radius; 4px hard borders and cut-corner panel outlines; boxes whose title sits in the top border ("Texts", "Buttons"); chunky pixel buttons in primary/success/warning/error colors; NES pixel icons (coin, heart, trophy, star); a pixel speech balloon; no gradients, no anti-aliasing, no soft shadows.
- https://fonts.google.com/specimen/Press+Start+2P (listed in the style data) — the pixel typeface; the local woff2 was verified loaded with `document.fonts.check`.

Style language reused (no logos or copy taken): the style tokens plus nearest Sweetie-16 colors — bg `#1A1C2C`, surface `#29366F`, text `#F4F4F4`, muted `#94B0C2`, accent `#EF7D57`, plus gold `#FFCD75`, green `#38B764`, blue `#41A6F6`. 0 px radius, 4 px solid borders, hard offset shadows, 8 px checkerboard dither page background, CRT scanline overlay, blocky sprites/scenes drawn on integer pixel grids with smoothing off, HUD labels and PRESS START/INSERT COIN copy.

## Libraries (all vendored, page has no runtime network refs)
| Library | Version | Source (HTTP 200 checked at download via curl) | Local path |
|---|---|---|---|
| NES.css | 2.3.0 (latest) | `https://cdn.jsdelivr.net/npm/nes.css@2.3.0/css/nes.min.css` | `vendor/nes.min.css` |
| Press Start 2P (fontsource) | 5.3.1 | `https://cdn.jsdelivr.net/npm/@fontsource/press-start-2p@5.3.1/files/press-start-2p-{latin,latin-ext}-400-normal.woff2` | `vendor/fonts/press-start-2p-*.woff2` + `vendor/fonts.css` |
| Fusion Pixel Font 12px proportional zh_hans (OFL) | 2026.11.10 | GitHub release `TakWolf/fusion-pixel-font` (otf.woff2 zip) | `vendor/fonts/fusion-pixel-12px-zh_hans.woff2`, `vendor/fonts/FusionPixel-OFL.txt` |
| Icons | — | NES.css built-in pixel icons (`nes-icon heart/coin/star/trophy`, data-URI backgrounds) | inside `vendor/nes.min.css` |

Font stack: `'Press Start 2P','Fusion Pixel',monospace` — Latin/headings hit Press Start 2P (fontsource), CJK falls through to Fusion Pixel so Chinese labels stay pixel-grid instead of a system sans. No Tailwind; layout is hand-written CSS. `index.html` opens from `file://`.

## Page — fictional 8-bit arcade game site "PIXEL QUEST / 像素远征"
Single static `index.html` (inline CSS + JS):
- Sticky HUD header: trophy brand, SCORE / HI-SCORE / WORLD / COINS / LIFE (NES heart icons), SFX ON/OFF; NES button nav (PLAY / 关卡 / 排行榜 / 补给站 / 订阅).
- Hero: Press Start 2P wordmark + Chinese subtitle, copy, CTAs, spec list; CRT frame with 192×108 canvas pixel scene (quantized moon, blocky mountains, tower, hero sprite, bobbing coin, drifting clouds), scanlines, WORLD / PRESS START overlay, hearts.
- PLAY — **COIN RUSH**: 30-second canvas game (←/→ or A/D, on-screen ◀ ▶ buttons for touch), coins +100, bombs cost one of 3 lives, falling items, DOM HUD + overlay, best score, NES `nes-progress` "world exploration".
- WORLD MAP: 4 level cards, each thumbnail rendered by the same pixel-scene renderer with per-level palettes; clicking switches hero canvas, HUD WORLD, progress bar, active state.
- HALL OF FAME: NES dark table with 今日/本周/全服 tabs; live best score appears in the YOU row and re-sorts.
- SUPPLY DEPOT: three `nes-container is-dark with-title` product cards with pixel canvas art, add-to-cart, cart bar (count/total), checkout/clear, toast.
- INSERT COIN: newsletter form with empty / invalid-email / no-consent / success states.
- Footer + NES `<dialog>` secret dialog + Konami-code easter egg (+30 coins).
- `window.__pixel.state()` is a read-only probe used by the acceptance script.

## Verification (Chromium headless, `file://`)
- `preview.png` 1440×900 and `preview-390.png` 390×844 (`--virtual-time-budget=6000`); reviewed visually at both widths plus full-page captures.
- CDP layout check: `scrollWidth == innerWidth` at 1440 (1440/1440) and 390 (390/390); at 390 no element extends past either viewport edge; document height 3926 (desktop) / 5461 (mobile).
- Fonts: `document.fonts.check('12px "Press Start 2P"')` and `"Fusion Pixel"` both true; h1 computed stack resolves to Press Start 2P.
- Network: no `loadingFailed`, no HTTP ≥ 400, no console/log errors across scripted interactions.
- Interactions exercised: level select (WORLD 2-1 → scene name/palette/progress 75%), leaderboard tab switch, cart add ×4 → ¥623 → checkout/clear, newsletter 4 states, SFX toggle, secret dialog open/close, Konami (+30 COINS), game start, deterministic collision run (4 coins / 400 pts / 3 lives after 5 s), full 30 s round end → overlay, YOU row and HUD synced.
- Note: level cards and items are canvas pixel art (explicitly allowed exception); all UI icons come from the NES.css icon set, no hand-written SVG icon font.
