# terminal — binnacle (fictional cloud-ops CLI / TUI)

## References (actually opened and screenshotted)

- **btop** — https://github.com/aristocratos/btop → real TUI screenshot `Img/alt.png` (1045×658), saved as `refs/btop-alt.png` (repo page: `refs/btop-github.png`).
  Observed: pure-black TUI, 1px panel borders with the title pressed into the top edge, solid-block meters (`█` fill on a dim track), compact stat rows at the top of each panel, a dense 100-column process table, and a key-hint bar along the bottom edge (`1 cpu  2 mem …`). Confirms: mono grid, block progress bars, bottom key hints, info-first panels.
- **k9s** — https://k9scli.io/ → `refs/k9s-site.png`.
  The marketing page is a light site, not TUI-coloured; the product itself is a terminal UI (“Kubernetes CLI To Manage Your Clusters In Style!”). Reused the vocabulary (fleet table, key-driven actions, key hints), not the palette.
- **Warp** — https://www.warp.dev/ → `refs/warp-home.png` (fetched HTML too while checking). Current homepage is a light pixel-grid page with small mono bracketed figure labels such as `[ fig. 1 — the factory ]`; adopted the bracketed-mono eyebrow/label pattern, not its colors.
- Tokens from the atlas applied: background `#050806`, ink `#9BFFB0`, muted `#54705F`, accent `#FFB86B`, border `#1C3A24`, radius `0px`, no shadows/gradients, single mono family everywhere, xterm block cursor. An amber-phosphor palette (the other half of the style language) is available through the built-in theme switch.

## Libraries (vendored locally; no network requests at runtime)

| Library | Version | Local files | Source |
|---|---|---|---|
| @xterm/xterm | 5.5.0 | `vendor/xterm.js`, `vendor/xterm.css` | jsDelivr `@xterm/xterm@5.5.0` (UMD build → global `Terminal`) |
| @xterm/addon-fit | 0.10.0 | `vendor/addon-fit.js` | jsDelivr `@xterm/addon-fit@0.10.0` (UMD → `FitAddon.FitAddon`) |
| JetBrains Mono (fontsource) | 5.2.5 | `vendor/jetbrains-mono-{400,500,700}.woff2` | jsDelivr `@fontsource/jetbrains-mono@5.2.5` |

All downloads returned HTTP 200; both JS files passed a Node syntax parse; the inline script passed `node --check`. Icons are text/box glyphs (no icon library); favicon is an inline data URI. xterm.js is a classic script, so everything works from `file://` with no build step.

## Page structure

- Sticky 34px status bar: `▚ binnacle v2.4.0`, region status, live UTC clock, `[ theme: green ]` toggle.
- Nav row: `./demo ./features ./commands ./install` + note.
- Hero: eyebrow `[ terminal ops console · v2.4.0 ]`, two-line H1, lede, install card (curl / brew / npm / go tabs + copy button), two CTAs, platform meta. Right column: **live fleet panel** (`fleet` / `logs` / `alerts` panes, load/req/p95 summary, keycap footer with `space pause`) + **deploy queue** panel + note.
- `01 / live demo`: command chips row, framed **xterm.js** terminal (banner, boot checks, prompt `binnacle@prod-eu:~$`, block cursor) and a key-hint bar.
- `02 / what's inside`: 2×2 bordered cells (TUI grid dividers) with ASCII snippets.
- `03 / the manual`: 9-command table (command / what it does / TUI key); becomes stacked cards under 640px.
- `04 / install`: 3 steps, `[ run install demo ]` ASCII progress simulator, support checklist, `binnacle doctor` snippet.
- Footer: tmux-style status line `[0] 0:binnacle*`, links, note.

## Interactions

- **xterm.js shell**: typed input, `↑/↓` history, Tab completion, `^C` cancel a running command, `^L` clear, `^T` toggle theme; commands `help fleet status top logs <svc> deploy <svc> rollback <svc> theme clear banner ls cat whoami version exit`; `deploy` animates a 14-block progress bar per stage; `top` redraws a live 6-line block and is cancellable.
- Quick-command chips, fleet pane tabs, live/pause ticker (fleet loads + logs + deploy queue), install package tabs, copy-to-clipboard, install simulator, page-wide green ↔ amber theme (topbar button, `theme` command, `^T`).
- Reduced-motion users start with the live ticker paused.

## Acceptance

- **1440×900** (CDP, `preview.png`): `innerWidth 1440`, `scrollWidth 1440` (no horizontal overflow), 0 elements overflowing the viewport, 18 xterm rows, 0 console messages/exceptions, every resource HTTP 200. Fresh-load screenshot saved.
- **390×844** (CDP `Emulation.setDeviceMetricsOverride`, `preview-390.png`): `innerWidth 390`, `scrollWidth 390`, 0 overflowing elements; xterm screen 324px wide (45 cols × 15 rows); commands table renders as stacked cards; tall-page inspection of all sections done.
- **Interaction run** (CDP, real key/mouse events): keyboard-typed `fleet` printed the fleet table with block bars; `help` chip printed the command list; `deploy api-gateway` ended `✓ api-gateway v2.4.1 is live (2.4s)`; logs pane + pause (`○ paused`) worked; theme toggle switched `data-theme` to `amber`; install simulator reached `✓ binnacle 2.4.0 installed in 1.8s`; real mouse click on copy reported `copied ✓` (a scripted `element.click()` has no user gesture in headless Chromium, so the clipboard check uses `Input.dispatchMouseEvent`).

## Theme

Single-polarity by design: the CRT phosphor screen has no light variant, so the page ships dark only.
The built-in `[ theme: green ]` control cycles phosphor hues (green / amber / cyan), not polarity.
Screenshots: `preview.png` and `preview-390.png` (dark).
