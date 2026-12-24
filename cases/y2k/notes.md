# Y2K — Nova Starr case

## References actually viewed

Evidence screenshots: `refs/ref-y2k-revival.png`, `refs/ref-bratgen.png` (1440×900 captures, 2026-12-24).

- **Starlite / "Y2K Revival" live template** — https://mmrahmanbappi.github.io/100-css-designs/02-bold-raw/016-y2k-revival (Chromium headless screenshot, 1440×900).
  Observed: hard-banded silver chrome display type with a dark edge, sky-blue → lilac page gradient, white four-point sparkles, glassy rounded track-list card, cyan/pink pill buttons, deep-indigo ink.
- **Brat Generator** — https://bratgen.io (Chromium headless screenshot, 1440×900).
  Observed: product UI for the brat look — bold lowercase compressed display type and the lime / hot-pink / lilac / cyan / blue colour chips. Its lime accent and pink/cyan set informed the ticker marquee and capsule accents. No logo, copy or artwork was reused.
- Supporting reading only (search summaries, not relied on visually): https://webflow.com/blog/y2k-aesthetic, https://save.design/elements/y2k-websites, https://theplusaddons.com/blog/y2k-web-design.

## Style language reused

Chrome gradient type with a hard 50% reflection band and ink stroke; iridescent pink/blue/lilac gradients on a light pastel canvas; four-point sparkles, soap bubbles and a vinyl/CD disc; glossy pill buttons with white top highlights and inner shadow; glass panels (white 50% + blur); bold geometric sans (Archivo Black) for display, Monoton for the retro ticker; deep indigo ink `#1A1238` and muted `#4B3C86`.

## Libraries (all self-hosted, no runtime CDN)

| Library | Version | Local path | Use |
| --- | --- | --- | --- |
| Tailwind CSS Play CDN | 3.4.16 | `vendor/tailwindcss.js` | layout / spacing / responsive utilities, inline `tailwind.config` |
| GSAP | 3.12.5 | `vendor/gsap.min.js` | floating bubbles, twinkling sparkles, toast enter/leave, bag-badge pop |
| vanilla-tilt.js | 1.8.1 | `vendor/vanilla-tilt.min.js` | 3D tilt + glare on hero cover, track cards, product cards |
| Lucide | 0.469.0 (UMD) | `vendor/lucide.min.js` | every UI icon via `data-lucide` (play, pause, disc, cassette, shirt, sticker, radio, bag, send, socials …) |
| Fontsource woff2 | Archivo Black 400, Space Grotesk 400/500/700, Monoton 400 | `vendor/fonts/*.woff2` | self-hosted `@font-face` (no Google Fonts request) |

`ScrollTrigger.min.js` was downloaded and later removed because the final build does not use it. There are no `http(s)` asset requests in the page; it opens straight from `file://`.

## Page structure

1. Monoton ticker marquee (news + capsule release).
2. Sticky glass pill nav — bubble logo, desktop links, 3 palette dots, bag button with counter badge, mobile menu toggle + collapsible panel.
3. Hero — "VIRTUAL POP IDOL" pill, chrome `NOVA` + iridescent `STARR` headline, copy, glossy/ghost CTAs, listener proof, CSS album cover (iridescent heart, vinyl disc behind, lime "NEW SINGLE!" sticker) with tilt + glare.
4. Lime marquee band.
5. `#singles` — 3 tilting track cards (CSS cover art, genre/year/length, play buttons).
6. `#drop` — `drop_timer.exe` window with 4 countdown tiles to next Jan 1 (computed in JS) + reminder CTA.
7. `#shop` — 3 product cards with CSS tiles and add-to-bag buttons.
8. `#club` — Star Club newsletter with validation and status line.
9. Footer (links, social icons, "Best viewed at 1024×768").
10. Fixed simulated player bar + toast stack.

### Interactions

- Palette switch: Bubblegum / Aqua / Lilac (CSS variables on `<html>`, synced header + mobile buttons, `aria-pressed`, toast).
- Simulated player: play/pause, previous/next, click-or-arrow-key seek, progress time, animated equalizer, close, Esc.
- Add-to-bag: item count badge + running total toast; bag button reports contents.
- Newsletter: invalid/valid email handling with inline message + toast.
- Mobile menu toggle; 3D tilt/glare cards; live countdown; GSAP float/twinkle ambience.


## Themes (light and dark)

- Contract: `<html data-theme="light|dark">` (beside the existing `data-palette`) is resolved before first paint by an inline `<head>` script — localStorage `atlas-theme:y2k` first, then `prefers-color-scheme`. The sticky nav's `sun-moon` button carries `data-theme-toggle`, is visible at every width, flips the attribute, updates `aria-label`/`aria-pressed`/title and persists the choice.
- Tokenization: all glass/surface colour literals moved into role tokens in `:root`. `--text` is the new body-copy role, while `--ink` stays the solid dark surface used by the marquee, cart badge, `bg-[var(--ink)]` chips and lime-band text; glass gets `--glass*`, edges `--line*`, highlights `--glint*`, stage lighting `--stage-*`, depth `--shadow*`, and there are `--toast-*`, `--chrome-*`, `--marquee-*`, `--badge-ring`, `--accent-ink`. Tailwind utilities that hard-coded white now read the same tokens (`bg-white/40 → bg-[var(--glass)]`, `border-white/80 → border-[var(--line)]`, `text-[var(--ink)] → text-[var(--text)]`). Decorative artwork (cover art, vinyl, bubbles, tiles) keeps its literal gradients — it is artwork, not chrome.
- Dark palette derivation: the Y2K stage flips the pastel canvas to deep indigo (`--bg1:#211347`, `--bg2:#0E0922`, `--bg3:#2C1159`) while keeping the same stage construction: white radial spotlights become low-alpha violet (`--stage-spot`), the dot grid dims to lavender, glass panels become violet-tinted translucent dark (`--glass:rgba(34,22,78,.58)`), edges become lavender hairlines (`--line:rgba(174,152,255,.32)`), glints drop to ~35% and contact shadows go black. Chrome display type and the iridescent gradient survive (silver on dark with a deeper stroke), and the three colour palettes keep switching only accents in dark (the dark block sits after the palette blocks, which only touch accents — the stage and text roles stay dark). `--ink` stays near-black so marquee, badges and lime bands keep their light-on-ink pairing.
- Reference check for dark: the Y2K Revival template and the brat generator (see above) are light-canvas pages; no dark y2k reference existed to copy, so the dark stage follows the chrome/iridescent-on-dark convention already present in the case's own vinyl/CD gradients (the dark `conic-gradient` disc supplies the `#16102F`–`#20174A` palette reused for the dark stage). `refs/state-light.png` and `refs/state-dark.png` hold the rendered state of each theme.

## Verification (Chromium 159 headless, `--no-sandbox --disable-gpu`)

- `preview.png` / `preview-light.png` / `preview-dark.png` — 1440×900, and `preview-390.png` — 390×844, regenerated with `/tmp/atlas-tools/shot.mjs` (Chromium 159 headless, light/dark schemes); reviewed. Nav collapses to palette + theme + bag + menu at 390, hero stacks, player compact.
- Overflow probe via `/tmp/atlas-tools/verify.mjs`: `scrollWidth <= innerWidth` at 1440 / 1280 / 1024 / 768 / 390 / 360 with zero console errors. The 1024 overflow from the off-canvas decorative bubble and the −2° scaled marquee was fixed by `overflow-x:clip` on `html` (body already carried it); the stage is not truncated at 1440 because the decorative overhangs are intentional.
- Interaction probe (temporary injected script, removed): player opens with title "Chrome Heart" and aria "Pause"; palette → `lilac` + `aria-pressed=true`; bag badge = 2 → visible; mobile menu opens; invalid email message shown; valid email success message shown; 42 Lucide `<svg>` rendered; Toasts created.
- Resource check: no failed loads; the only console message is Tailwind Play CDN's "should not be used in production" notice. `ScrollTrigger.min.js` vendored during exploration but unused → deleted.
- Known limitations: playback is simulated (no audio asset, progress advances on a timer); album/shop art is CSS gradients + Lucide icons (no external imagery); countdown target is the next Jan 1 computed at runtime; the "card entrance / scroll reveal" animations were deliberately dropped because headless virtual time froze them mid-opacity — entrance visibility no longer depends on JS.
