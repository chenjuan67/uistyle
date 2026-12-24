# skeuo — case notes

Style id: `skeuo` (Skeuomorphism / 拟物化). Mode: light. Group: legacy.
Original product: **Aurelia Hi-Fi — The Listening Desk**, a fictional 1974 hi-fi console presented as a retro desktop.
All names, record titles, liner notes and the labelless rubber stamp are original; no brand logo, artwork, audio or copy from any real product is used.

Entry point: `index.html` — static page, no build step, opens over `file://`. Every dependency is vendored; the page makes **zero external requests**.

## References actually checked

All captured with Chromium headless at 1440×900 into `refs/`.

| Reference | URL | What was observed | Evidence |
|---|---|---|---|
| 98.css official demo | https://jdan.github.io/98.css/ | Windows 95 reconstruction: navy→#1084d0 title-bar gradient, silver #c0c0c0 panels, hard 2 px outset/inset bevels (the library builds them from four inset box-shadows, e.g. `.window{box-shadow:inset -1px -1px #0a0a0a, inset 1px 1px #dfdfdf, inset -2px -2px grey, inset 2px 2px #fff}`), beveled buttons and sunken inputs, pixel UI type, no rounded corners. | `refs/ref-98css.png` |
| 7.css official demo | https://khang-nd.github.io/7.css/ | Windows 7 Aero language: blue translucent glass frame, glossy title text, rounded outer corners with soft outer glow/shadow, pill-shaped gradient buttons with a lighter top, white content well. Confirms the gloss + glass branch of skeuomorphism; 98.css was chosen as the base because its hard bevels read better against wood and leather. | `refs/ref-7css.png` |
| Teenage Engineering | https://teenage.engineering/ | Physical product imagery used as UI: white/off-white molded objects with raised and embossed forms, hard offset shadows, sculpted spheres and drawers — relief and material are the navigation; thin outline icons in the black header. Confirms the "tactile hardware surface" approach, though in white plastic rather than wood/brass. | `refs/ref-teenage.png` |
| Apple Books (listed in style data) | https://www.apple.com/apple-books/ | Now resolves to a region gate and a flat white Apple marketing page with no skeuomorphic surface at all. Recorded as a negative check; **not** used as visual evidence. | `refs/ref-applebooks.png` |

Fonts were not judged from the references; the style tokens (wood gradient, leather/paper surfaces, `#3A2A18` ink, `#4FBF5A` accent, 6 px radius, Georgia / Helvetica) drove the palette.

## Style language reused

- **Walnut desk**: layered CSS gradients — 91.5°/89° repeating grain, top warm key light, radial vignette — plus one 160 px inline `feTurbulence` SVG noise tile as the top background layer. No bitmap textures.
- **Tooled leather**: dark brown radial + linear gradient with a `1px dashed` stitched inset (`::after`) on the player panel, notes panel, menu bar and taskbar; inner top highlight and bottom shadow for thickness.
- **Brass**: radial-gradient face with a bright upper-left specular and dark lower rim; conic-gradient tick ring and knurled rim on the volume knob; brass text gradient on the AURELIA wordmark; brass thumb on the seek fader.
- **Paper**: cream gradient, red ledger margin line, ruled 28 px lines in the notes page, dashed deckle border, warm drop shadow, rotated 0.25° track-list sheet with a red round rubber stamp (multiply blend).
- **Black vinyl**: repeating-radial groove gradient, static conic specular overlay, cream centre label with a spindle hole and an off-centre amber mark; only the disc rotates (3.4 s) while playing.
- **Gloss + depth**: every round button has a top specular pseudo-element, inset highlight, inner bottom shade and a soft drop shadow; pressing translates 1 px and inverts to an inset shadow; the green play button uses the `#4FBF5A` accent with a glow.
- **Typography**: 98.css pixel face limited to window chrome, status bars and calculator keys; Georgia for track titles and notes headings; Bebas Neue for engraved panel labels, serials and taskbar; Courier Prime for times, word count, paper meta and the LCD.
- **98.css chrome**: untouched `.window`, `.title-bar`, `.title-bar-controls`, `.status-bar`, `.status-bar-field` and button/range mechanics; only the range thumb, status-bar colours and panel skins are restyled.

## Libraries (all vendored; every URL returned HTTP 200)

| Library | Version / license | CDN source | Local path | Use |
|---|---|---|---|---|
| 98.css | 0.1.21, MIT | `https://cdn.jsdelivr.net/npm/98.css@0.1.21/dist/98.css` (+ `ms_sans_serif.woff2`, `ms_sans_serif_bold.woff2`) | `vendor/98.css`, `vendor/ms_sans_serif*.woff2` | All three window frames, title bars and Minimize/Maximize/Close buttons, status bars, the seek `<input type=range>` track, calculator keys with their outset/inset press states. The CSS's relative font URLs resolve to the local woff2 files. |
| @phosphor-icons/web (fill) | 2.1.1, MIT | `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/fill/style.css` + `Phosphor-Fill.woff2` | `vendor/phosphor/fill/style.css`, `vendor/phosphor/fill/Phosphor-Fill.woff2` | Every UI icon: menu commands, window title icons, play/pause/skip, save, taskbar, status icons. No hand-drawn interface SVG; the only SVG is the inline noise texture. |
| @fontsource/bebas-neue | 5.3.1, OFL-1.1 | `https://cdn.jsdelivr.net/npm/@fontsource/bebas-neue@5.3.1/files/bebas-neue-latin-400-normal.woff2` | `vendor/fonts/bebas-neue-latin-400-normal.woff2` | Words "AURELIA", panel labels (VOLUME / OUTPUT), serials, SAVE PAGE, taskbar labels, rubber-stamp text. |
| @fontsource/courier-prime | 5.3.1, OFL-1.1 | `https://cdn.jsdelivr.net/npm/@fontsource/courier-prime@5.3.1/files/courier-prime-latin-{400,700}-normal.woff2` | `vendor/fonts/courier-prime-latin-400-normal.woff2`, `...-700-normal.woff2` | Liner-notes textarea (28 px ruled lines), timecodes, durations, word count, LCD digits, menu shortcut hints. |

No Tailwind or JS framework — a maintained component CSS library exists and is used directly; the behaviour is ~25 KB of vanilla JS.

## Page structure

```
.desk (wood)
├─ header.menubar (leather)            brand, File/Playback/Window/Help menus, power LED, clock/date
├─ main.desktop (2-col grid → 1-col)
│  ├─ section.window#win-player        98.css window
│  │   └─ .window-body.leather.player
│  │       ├─ .deck  [sleeve+vinyl] [now playing: title, artist, seek, transport] [knob + 12-LED meter]
│  │       ├─ .rack  paper track list (5 tracks), rubber stamp, pressing footer
│  │       └─ 98.css status bar ("READY · PRESS PLAY", "44.1 kHz / 16-bit", "SIDE A · 18:21")
│  ├─ side
│  │   ├─ section.window#win-notes     leather + ruled paper textarea, SAVE PAGE, status bar
│  │   └─ section.window#win-calc      gunmetal case, LCD output, 4×5 98.css calculator grid
├─ footer.taskbar                      PLAYER / NOTES / CALC restore buttons, desk tag, clock
├─ dialog#about-dialog                 paper "About the desk" + keyboard hints
└─ #toast
```

## Interactions (implemented and verified)

1. **Player** — Play/Pause (green gloss button) toggles `is-playing`, swaps the Phosphor icon, `aria-pressed`, status text and power LED; the vinyl spins. Prev/Next and clicking a paper row switch track (title, number, duration, `aria-current`). A 250 ms timer advances the seek position/duration readout; the brass fader seeks. Auto-advance; the last track stops with a toast ("End of Side A"). No audio assets — transport is simulated.
2. **Brass volume knob** — 0–11 via pointer drag, mouse wheel, or arrow/Home/End keys; `role="slider"` with live `aria-valuenow`/`aria-valuetext`, degree rotation, dB readout and 12-LED output meter (dimmed when not playing).
3. **Liner notes** — editable ruled paper with live word/char count; SAVE PAGE writes `localStorage` (restored on reload; failures are caught and reported in the status bar/toast); "New page" restores the printed default; Ctrl/⌘+S saves.
4. **Calculator** — full four-function logic with 12-digit entry, sign, percent, divide-by-zero → `Error`, operator highlight in the 98.css pressed style; buttons and physical keyboard (digits, `. + - * / % Enter Backspace`) when the calculator is alive and owns focus.
5. **Desktop windows** — title-bar drag on ≥761 px with desk-bounds clamping and z-order raising; Minimize, Maximize/Restore (grid-column expansion, keeps layout flow), Close, and restore from taskbar buttons. Maximize/Minimize buttons and transforms are cleaned up on resize to mobile.
6. **Menus & About** — File / Playback / Window / Help dropdowns (click or ArrowDown; Escape/outside click closes); commands for new/save note, hints toast, About dialog, transport, volume, window focus, restore-all; Help and Window menus collapse at <760 px while their commands remain in File/Playback.

Verification harness (temporary copy of the page, then removed) reported at 1440: `errors: []`, harness results `play:true`, `next:title "Brass & Rain"`, `trackClick:"Midnight Ledger"`, `vol:7 / 171.8deg / -24 dB`, `calc:56`, `calcDivZero:Error`, `calcPercent:5.03`, `note:5 words · 23 chars` → saved status, minimize/restore, maximize/restore, menu open, About open/closed, close→taskbar reopen — all true.

## Acceptance results

| Check | Result |
|---|---|
| `preview.png` | 1440×900, taken from `file://` with `--virtual-time-budget=6000`; inspected: wood desk, leather panels with stitching, vinyl/sleeve, gloss transport, brass knob + LED meter, ruled paper notes, ruled track list with stamp, 98.css windows/status bars/calculator keys, text legible, windows balanced to the taskbar. |
| 390 width, real viewport | Driven through CDP `Emulation.setDeviceMetricsOverride` (plain headless `--window-size=390` clamps the layout viewport to 500): `innerWidth 390`, `clientWidth 390`, `scrollWidth 390`, `scrollHeight 1901`; `preview-mobile.png` 390×844, `preview-mobile-full.png` 390×1901, `preview-mobile-bottom.png` 390×844. No horizontal overflow; title-bar controls fit; notes/calculator fit; mobile calc `9×9=81`; its window rect measured `left 10 → right 380` in a 390 viewport. |
| Fonts | `document.fonts.check` returned true for Bebas Neue, Courier Prime, Pixelated MS Sans Serif (98.css) and Phosphor-Fill at 1440 and 390. |
| Local references | Every `src`/`href`/font URL resolves to an existing file; `EXTERNAL_REFS []`; JS `node --check app.js` OK; CSS braces 229/229; no duplicate IDs. |
| JS runtime | No page errors / failed resource messages in headless stderr; harness `errors: []`. |
| 1440 overflow | `scrollWidth == clientWidth` (1424, classic scrollbar present) before and after the interaction sweep. |

Repro:
```bash
# desktop (viewport width works normally at 1440)
chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars --window-size=1440,900 \
  --virtual-time-budget=6000 --allow-file-access-from-files --screenshot=preview.png "file://$PWD/index.html"
# mobile: enforce 390 through CDP (headless-new clamps --window-size to a 500px minimum)
python3 /tmp/skeuo_cdp.py   # Emulation.setDeviceMetricsOverride(390×844) → preview-mobile*.png
```

## Modern usability / performance notes

- **Image-free materials** keep the page light and crisp at any DPR: gradients + a single 160 px noise tile; total payload is ~391 KB (of which ~348 KB is fonts + CSS; the 98.css pixel faces are only 13 KB). No bitmaps for wood, leather, paper or brass.
- **Paint cost**: ~229 CSS rules with many multi-stop gradients, conic gradients, dashed pseudo-borders and layered shadows. This is cheap at rest and the only continuous animation is the vinyl's transform rotation (compositor-friendly, paused unless playing and disabled by `prefers-reduced-motion`). On low-end mobile the stacked radial/conic layers are the first thing to simplify if profiling shows paint pressure.
- **98.css usability**: the 12 px Pixelated MS Sans Serif is intentionally limited to window chrome, status bars and calc keys — body copy uses Georgia/Courier at 13.5–15 px. 98.css's global `button` styling is overridden per custom control (`.gloss-btn`, `.track-row`, `.menu-cmd`, `.task-btn`) so hit targets are 30–64 px instead of the library's 14 px default. `:focus-visible` brass outlines are provided on all custom controls.
- **A11y**: `role="slider"` with ARIA value text and keyboard control on the knob; `aria-pressed` on Play; `aria-current` on the active track; `aria-live` LCD/toast; labelled range and textarea; native `<dialog>` for About; Escape closes menus; Space/←→/↑↓ shortcuts don't fire while typing in the textarea.
- **File:// caveats**: `localStorage` can be unavailable or per-file-origin in some browsers; save errors are caught and shown instead of failing silently. Fonts load from relative files (no CORS/CDN dependency). No network at all.
- **Simulated audio**: the player has no audio files; play state, meter and progress are honest UI simulation, and the About dialog says so. Real playback would need a `<audio>` element and a visible source/licensing line.
- **Skeuomorphism trade-off**: texture + gloss layers are stylistic debt — hard to theme, verbose to maintain, and they compete with data density. Here the material treatment is contained to the player deck, paper sheets and chrome; functional labels and ledger structure keep it legible. It's a showcase piece, not a template for dense product UI.
