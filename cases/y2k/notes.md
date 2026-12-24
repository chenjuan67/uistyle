# Y2K — Nova Starr case

## References actually viewed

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

## Verification (Chromium 159 headless, `--no-sandbox --disable-gpu`)

- `preview.png` — 1440×900, `file://…/cases/y2k/index.html`, `--virtual-time-budget=6000`; reviewed with the image viewer.
- `preview-390.png` — 390×844, same method; reviewed; no horizontal overflow, nav collapses to bag + menu, hero stacks, player compact.
- Overflow probe (temporary injected script, removed afterwards): `document.documentElement.scrollWidth <= window.innerWidth` at window widths 390 / 600 / 768 (headless reports innerWidth 500 for the 390 run; measured 485 ≤ 500).
- Interaction probe (temporary injected script, removed): player opens with title "Chrome Heart" and aria "Pause"; palette → `lilac` + `aria-pressed=true`; bag badge = 2 → visible; mobile menu opens; invalid email message shown; valid email success message shown; 42 Lucide `<svg>` rendered; Toasts created.
- Resource check: no failed loads; the only console message is Tailwind Play CDN's "should not be used in production" notice. `ScrollTrigger.min.js` vendored during exploration but unused → deleted.
- Known limitations: playback is simulated (no audio asset, progress advances on a timer); album/shop art is CSS gradients + Lucide icons (no external imagery); countdown target is the next Jan 1 computed at runtime; the "card entrance / scroll reveal" animations were deliberately dropped because headless virtual time froze them mid-opacity — entrance visibility no longer depends on JS.
