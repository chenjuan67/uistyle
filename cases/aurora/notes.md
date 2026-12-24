# Aurora UI — case study: "Lumen"

A fictional real-time AI observability product (name, copy, metrics, customers and testimonial are invented). The page implements the "Aurora / aurora mesh gradient" style from the atlas: near-black canvas, multi-colour blurred light fields (indigo, violet, magenta, cyan), glass surfaces, gradient display type and slow ambient motion.

## References (checked, 2026-12-24)

- https://linear.app/ — fetched (HTTP 200) and screenshotted at 1440×900 with Chromium headless.
  Observed: near-black canvas `#08090A`, hairline `rgba(255,255,255,.08)` borders, light pill buttons, oversized tight-tracked Inter display type, a framed product UI carrying the visual weight, a soft glow behind/under it, colour reserved for tiny accents.
- https://stripe.com/ — fetched (HTTP 200, redirected to /jp) and screenshotted at 1440×900.
  Observed: the signature multi-stop mesh gradient (blurple → cyan → orange → magenta) as large soft-edged organic shapes behind the hero; big display type with a gradient highlight; white/cool neutral surfaces around it.
- https://tastekit.dev/apps/stripe/marketing/DESIGN.md and https://faundr.dev/resources/design-md/linear/DESIGN.md — written style analyses used to confirm tokens (Stripe mesh stops + soft glow; Linear near-black + hairline borders + product frame).
- https://devsnips.site/library/tailwind/sections/premium-visual/aurora-hero/sharp-glassmorphism — aurora hero recipe: drifting fuchsia/indigo/cyan/purple blobs with screen blend, frosted glass panel, luminous top edge, cyan status dot, gradient CTA.

No brand logos, copy or assets were copied; only the style language was reused.

## Style features implemented

- Background: `#07070D`; five `radial-gradient(closest-side, color, transparent)` blobs with `filter: blur(92px)`, `mix-blend-mode: screen`, radial mask on the field so the colour falls off at the edges.
- Palette: indigo `#6366F1` / accent `#818CF8`, violet `#A855F7`, magenta `#EC4899` / fuchsia `#F472B6`, cyan `#22D3EE`, blue `#3B82F6`.
- Glass: translucent white gradients, 1px `rgba(255,255,255,.06–.14)` borders, `backdrop-filter: blur(22–26px)`, inset top highlight, soft indigo outer shadow.
- Gradient text: `background: linear-gradient(100deg,#C7D2FE,#A78BFA,#F0ABFC,#67E8F9)` clipped to text for "in full color." in the hero and CTA.
- Fine grid overlay + SVG grain for texture; floating glass stat chips; framed app window with glow underneath (Linear pattern).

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

- Dashboard tabs switch datasets (KPIs, 26 chart bars, model list, headings) with GSAP tween; numbers count/format with tabular numerals.
- Mouse parallax: five blob wrappers and the dashboard tilt (`quickTo`) on fine pointers; hero exit resets.
- Ambient blob drift (GSAP `repeat:-1, yoyo`), floating chips, hero intro timeline, scroll reveals, stat count-ups (ScrollTrigger).
- Demo video modal: opens from hero/CTA, autoplays on real click, pauses on close, closes on backdrop click, close button or Escape; body scroll locked.
- Mobile menu toggle (aria-expanded, icon swap), header scrolled state.
- `prefers-reduced-motion` skips all GSAP animation; content remains visible.

## Verification

- `preview.png` (1440×900) and `preview-390.png` (390×844) rendered by Chromium 159 headless from `file://…/cases/aurora/index.html` with `--virtual-time-budget=7000`; both inspected.
- CDP run (Chromium headless, remote debugging): 32 Lucide SVGs rendered, 0 leftover `<i data-lucide>`; Inter loaded (`document.fonts.check('16px Inter') === true`); h1 `70.4px` at 1440, `40.8px` at 390; dashboard opacity 1 after the entrance timeline.
- Tab click → "Spend": KPIs `$1,284 / $8,940 / 38%`, labels "Spend today / Month forecast / Budget used", chart title "Spend over time", model list updated, `aria-selected` correct.
- Modal: opens with `aria-hidden=false`, body overflow hidden, `<video>` loads the local file (duration 8 s, 960×540, no error); a real CDP mouse click starts playback (`paused=false`, `currentTime≈1.99s`); backdrop click and Escape close and pause it.
- Layout: `scrollWidth == innerWidth` at 1440 and 390, no horizontal scroll. One flagged element at 390 is the testimonial's decorative glow, clipped by its `overflow-hidden` parent. KPI labels at 390 no longer truncate (verified with the longest labels, "Month forecast").
- Runtime console/network in CDP: no errors, no failed requests, no HTTP ≥ 400. Only entry is Tailwind Play CDN's expected "not for production" info warning.
- Note: GSAP's default lag smoothing is disabled (`gsap.ticker.lagSmoothing(0)`) so the headless virtual-time screenshots show the completed entrance state; GSAP clamps large frame gaps to 33 ms otherwise.

## Files

```
index.html          single-file page (Tailwind classes + custom CSS + inline JS)
vendor/             tailwind.min.js, gsap.min.js, ScrollTrigger.min.js, lucide.min.js, fonts/inter-latin-wght-normal.woff2
tour.mp4            8 s locally generated product tour
tour-poster.jpg     poster frame for the video
preview.png         1440×900
preview-390.png     390×844
notes.md            this file
```
