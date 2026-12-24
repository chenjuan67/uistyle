# Aurora UI — case study: "Lumen"

A fictional real-time AI observability product (name, copy, metrics, customers and testimonial are invented). The page implements the "Aurora / aurora mesh gradient" style from the atlas: purple-ink canvas in daylight, near-black canvas at night, multi-colour blurred light fields (indigo, violet, magenta, cyan), glass surfaces, gradient display type and slow ambient motion.

## References (checked, 2026-12-24)

- https://linear.app/ — fetched (HTTP 200) and screenshotted at 1440×900 with Chromium headless (`refs/ref-linear-dark.png`).
  Observed: near-black canvas `#08090A`, hairline `rgba(255,255,255,.08)` borders, light pill buttons, oversized tight-tracked Inter display type, a framed product UI carrying the visual weight, a soft glow behind/under it, colour reserved for tiny accents.
- https://stripe.com/ — fetched (HTTP 200, redirected to /jp) and screenshotted at 1440×900 (`refs/ref-stripe.png`, checked 2026-12-24 for the light palette).
  Observed: the signature multi-stop mesh gradient (blurple → cyan → orange → magenta) as large soft-edged organic shapes behind the hero on a **white/cool neutral canvas**; big display type with a gradient highlight; white surfaces and thin grey hairlines. This is the evidence for the daylight (light) aurora palette: light canvas `#F6F5FC`, pastel-blended blobs, white glass, ink-plum copy, and gradient type shifted to 600-level stops so it reads on white.
- https://tastekit.dev/apps/stripe/marketing/DESIGN.md and https://faundr.dev/resources/design-md/linear/DESIGN.md — written style analyses used to confirm tokens (Stripe mesh stops + soft glow; Linear near-black + hairline borders + product frame).
- https://devsnips.site/library/tailwind/sections/premium-visual/aurora-hero/sharp-glassmorphism — aurora hero recipe: drifting fuchsia/indigo/cyan/purple blobs with screen blend, frosted glass panel, luminous top edge, cyan status dot, gradient CTA.

No brand logos, copy or assets were copied; only the style language was reused.

## Style features implemented

- Background: `#07070D` (dark, primary) / `#F6F5FC` (light); five `radial-gradient(closest-side, color, transparent)` blobs with `filter: blur(92px)`, `mix-blend-mode: screen` at `.85` opacity (dark) or normal blend at `.5` opacity (light, so the same stops read as pastel daylight washes), radial mask on the field so the colour falls off at the edges.
- Palette: indigo `#6366F1` / accent `#818CF8`, violet `#A855F7`, magenta `#EC4899` / fuchsia `#F472B6`, cyan `#22D3EE`, blue `#3B82F6`.
- Glass: translucent white gradients, 1px `rgba(255,255,255,.06–.14)` borders, `backdrop-filter: blur(22–26px)`, inset top highlight, soft indigo outer shadow.
- Gradient text: `background: linear-gradient(100deg,#C7D2FE,#A78BFA,#F0ABFC,#67E8F9)` clipped to text for "in full color." in the hero and CTA.
- Fine grid overlay + SVG grain for texture; floating glass stat chips; framed app window with glow underneath (Linear pattern).

## Themes

Dark is the primary look (`preview.png` = dark, the aurora the style is known for). A light "daylight aurora" palette was added on the same structure and the same semantic variables (`:root` = light, `html[data-theme="dark"]` = dark):

| Role | Light (daylight) | Dark (primary) |
|---|---|---|
| canvas (`--bg-rgb`) | `#F6F5FC` cool white | `#07070D` |
| foreground (`--fg-rgb`) | `#181426` plum ink | `#FFFFFF` |
| muted (`--muted-rgb`) | `#58546C` | `#A1A1AA` |
| accent (`--accent-rgb`) | `#4F46E5` indigo-600 | `#818CF8` |
| glass surface | white 74%→44% gradient, `rgba(24,20,38,.09)` border | white 8.5%→3% gradient, `rgba(255,255,255,.12)` border |
| blobs | normal blend, opacity .5, saturation .95 | screen blend, opacity .85 |
| window / inset / chip panels | white glass (`rgba(255,255,255,.84)`, `.55`, `.76`) | `rgba(8,8,18,.9)`, `rgba(0,0,0,.25)`, `rgba(13,13,25,.72)` |
| gradient display type | `#4338CA → #7C3AED → #C026D3 → #0891B2` | `#C7D2FE → #A78BFA → #F0ABFC → #67E8F9` |
| modal / backdrop | white panel, `rgba(24,20,38,.35)` scrim | dark panel, `rgba(3,3,10,.8)` scrim |

How the light palette was derived: Stripe's light homepage (checked 2026-12-24, `refs/ref-stripe.png`) shows the mesh-gradient vocabulary on a white/cool ground — saturated soft-edged colour shapes on white canvas, white product surfaces, ink type and a gradient-highlighted display line. The light palette keeps every aurora mechanism (blurred gradient blobs, radial mask, grid + grain, glass blur, gradient text, framed console) and only flips the tonal roles: canvas to cool white `#F6F5FC`, ink to plum `#181426` (not pure black, keeping the violet cast), accent to indigo-600, glass to white translucency, and the display gradient to 600-level stops for contrast on white. Blobs keep their original stops but switch from `screen` + .85 to normal blend + .5 so they land as pastel washes instead of glowing light. The dark primary remains as before (Linear reference, `refs/ref-linear-dark.png`).

Theme contract: `<html data-theme="light|dark">`, a `<head>` script resolving `localStorage` key `atlas-theme:aurora` first and `prefers-color-scheme` second, and a glass header toggle with `data-theme-toggle`. All Tailwind `text-white/*`, `bg-white/*`, `border-white/*` and `bg-black/*` utilities were re-pointed at `--fg-rgb` / `--bg-rgb` variables in the Tailwind config, and the hand-written CSS reads the same variables, so the two themes share one rule set.

## Libraries (all vendored locally, no network needed at runtime)

| Library | Version | Local path | Source |
|---|---|---|---|
| Tailwind CSS Play CDN | 3.4.17 | `vendor/tailwind.min.js` | https://cdn.tailwindcss.com/3.4.17 |
| GSAP | 3.12.5 | `vendor/gsap.min.js` | https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js |
| GSAP ScrollTrigger | 3.12.5 | `vendor/ScrollTrigger.min.js` | https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js |
| Lucide icons (UMD) | 0.469.0 | `vendor/lucide.min.js` | https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js |
| Inter (variable, latin) | latest | `vendor/fonts/inter-latin-wght-normal.woff2` | https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-wght-normal.woff2 |

Generated assets: `tour.mp4` (960×540, 8 s, 12 fps H.264, 143 KB) and `tour-poster.jpg` were built locally with Python/PIL + ffmpeg, so the demo modal has no external video dependency.

## Page structure

1. Fixed glass navbar (brand orb, 4 links, Sign in, gradient CTA, mobile menu).
2. Hero: aurora field + grid + grain; eyebrow pill; H1 with gradient second line; subcopy; gradient + glass CTAs; trust line; framed dashboard visual ("console" window with Overview / Traces / Spend tabs, 3 KPI cells, 26-bar chart, model list, guardrail row) and two floating glass chips.
3. Logo strip (six fictional wordmarks with Lucide icons).
4. Stats band (48B / 99.99% / 38% / 6 min, count-up on scroll).
5. Features bento (one wide "Live traces" card with a trace waterfall visual + six glass cards).
6. Testimonial glass panel (fictional quote + avatar).
7. CTA with its own aurora field and gradient headline.
8. Footer (brand + status dot + 3 link columns + social icons).
9. Demo modal with the local MP4.

## Interactions

- Theme toggle in the fixed glass navbar (moon/sun swap via CSS, `aria-label`/`aria-pressed`, `theme-color` meta) flips `data-theme`, keeps the GSAP/scroll state, and persists to `localStorage` (`atlas-theme:aurora`).
- Dashboard tabs switch datasets (KPIs, 26 chart bars, model list, headings) with GSAP tween; numbers count/format with tabular numerals.
- Mouse parallax: five blob wrappers and the dashboard tilt (`quickTo`) on fine pointers; hero exit resets.
- Ambient blob drift (GSAP `repeat:-1, yoyo`), floating chips, hero intro timeline, scroll reveals, stat count-ups (ScrollTrigger).
- Demo video modal: opens from hero/CTA, autoplays on real click, pauses on close, closes on backdrop click, close button or Escape; body scroll locked.
- Mobile menu toggle (aria-expanded, icon swap), header scrolled state.
- `prefers-reduced-motion` skips all GSAP animation; content remains visible.

## Verification

- `preview.png` — 1440×900 primary (dark) first screen, regenerated with
  `node /tmp/atlas-tools/shot.mjs aurora cases/aurora/preview.png --width=1440 --height=900 --scheme=dark`.
- `preview-light.png` / `preview-dark.png` — the same screen in each theme (both generated with `shot.mjs`; the light render was inspected full-page: pastel blob field on a cool white ground, white glass navbar/console, plum ink copy, gradient headline in 600-level indigo→violet→fuchsia→cyan, dark-on-white dashboard labels).
- `preview-390.png` — 390×844 light first screen (theme toggle and hamburger sit beside the wordmark in the glass nav).
- `refs/state-light-1440.png` / `refs/state-dark-1440.png` — first-screen state per theme; `refs/ref-stripe.png`, `refs/ref-linear-dark.png` — light/dark references.
- CDP run (Chromium headless, remote debugging): 32 Lucide SVGs rendered, 0 leftover `<i data-lucide>`; Inter loaded (`document.fonts.check('16px Inter') === true`); h1 `70.4px` at 1440, `40.8px` at 390; dashboard opacity 1 after the entrance timeline.
- Tab click → "Spend": KPIs `$1,284 / $8,940 / 38%`, labels "Spend today / Month forecast / Budget used", chart title "Spend over time", model list updated, `aria-selected` correct.
- Modal: opens with `aria-hidden=false`, body overflow hidden, `<video>` loads the local file (duration 8 s, 960×540, no error); a real CDP mouse click starts playback (`paused=false`, `currentTime≈1.99s`); backdrop click and Escape close and pause it.
- Layout: `scrollWidth <= innerWidth` at 1440 / 1280 / 1024 / 768 / 390 / 360 (shared verifier), no horizontal scroll. One flagged element at 390 is the testimonial's decorative glow, clipped by its `overflow-hidden` parent. KPI labels at 390 no longer truncate (verified with the longest labels, "Month forecast").
- Theme checks (`node /tmp/atlas-tools/verify.mjs aurora`): `prefers-color-scheme` light/dark resolves `data-theme` accordingly, light and dark backgrounds differ, `[data-theme-toggle]` flips the attribute and the choice survives a reload; result `ok aurora`.
- Runtime console/network in CDP: no errors, no failed requests, no HTTP ≥ 400. Only entry is Tailwind Play CDN's expected "not for production" info warning.
- Note: GSAP's default lag smoothing is disabled (`gsap.ticker.lagSmoothing(0)`) so the headless virtual-time screenshots show the completed entrance state; GSAP clamps large frame gaps to 33 ms otherwise.

## Files

```
index.html          single-file page (Tailwind classes + custom CSS + inline JS)
vendor/             tailwind.min.js, gsap.min.js, ScrollTrigger.min.js, lucide.min.js, fonts/inter-latin-wght-normal.woff2
tour.mp4            8 s locally generated product tour
tour-poster.jpg     poster frame for the video
preview.png         1440×900 (dark primary)
preview-light.png   1440×900 daylight theme
preview-dark.png    1440×900 night theme
preview-390.png     390×844 (light first screen)
refs/               ref-stripe.png, ref-linear-dark.png, state-light-1440.png, state-dark-1440.png
notes.md            this file
```
