# Organic / Biophilic — case study: "Loam"

A fictional small-batch botanical body-care brand (name, copy, products, reviews, people and numbers are invented). The page implements the atlas "organic / biophilic" style: cream and sand grounds, deep forest-green ink, sage and terracotta accents, uneven pebble border radii, leaf and pebble shapes, soft natural shadows, and a Fraunces (serif) + Inter (sans) pairing.

## References (actually fetched / screenshotted, 2026-12-24)

- https://www.headspace.com/ — HTTP 200, saved and screenshotted at 1440×900 (`refs/ref-headspace-1440.png`).
  Observed: warm cream section fill `#F9F4F2`, white canvas, card radius `24px`, pill CTAs at `32px`, soft shadow `rgba(65,61,69,.2) 0 2px 0 0` with a pressed bevel, heavy but friendly sans display type. Confirmed independently by the DOM-derived style analysis at https://tastekit.dev/apps/headspace/marketing/DESIGN.md (200): ink `#2d2c2b`, cream `#f9f4f2`, warm card border `#e2ded9`.
- https://www.bamford.co.uk/ — HTTP 200, screenshotted at 1440×900 (`refs/ref-bamford-1440.png`).
  Observed: cream canvas, lowercase serif wordmark, wide-tracked uppercase navigation, photographic calm, muted natural palette; its CSS uses a humanist sans (`trade-gothic-next`) for body copy.
- https://www.calm.com/ and https://www.aesop.com/us/ returned HTTP 403 to curl (bot protection) and were not used as evidence.
- Style tokens also follow the atlas entry for `organic` (`#F1EBDD` background, `#FAF6EC` surface, `#233D2C` text, `#7A6B4F` muted, `#C96F4A` accent, `11px–30px` asymmetric radii, `1px rgba(35,61,44,.14)` border).

No brand logos, copy, imagery or fonts were copied; only the style language was reused. The reference screenshots are kept in `refs/` for the record.

## Style features implemented

- **Palette**: background `#F1EBDD`, surface `#FAF6EC`, ink `#233D2C`, muted `#7A6B4F`, terracotta `#C96F4A`, sage `#8FA37E` / moss `#4F6B54`, sand `#E3D3B6`, hairline `rgba(35,61,44,.14)`. Deep forest band `#233D2C` for the impact section and `#1F3627` footer for contrast.
- **Organic radii**: asymmetric corner sets throughout, e.g. `26px 14px 30px 16px` cards (`:nth-child(even)` mirrors it), `28px 14px 30px 16px` buttons, `46px 24px 50px 28px` soil band, `44px 24px 48px 28px` newsletter, `54% 46% 50% 50% / 48% 52% 48% 52%` icon tiles and avatars.
- **Shapes & motifs**: a hand-drawn pebble/blob hero backdrop with sage sprigs and an amber pump bottle; radial background blobs for botanical panel and newsletter; a wavy dashed connector across ritual steps; leaf marks in the marquee, cards, cart and footer; a slow-spinning circular type badge ("SMALL-BATCH · WILLAMETTE VALLEY · EST. 2016").
- **Soft natural shadows**: large, diffuse, low-opacity forest-tinted shadows (`rgba(35,61,44,…)`) rather than hard drop shadows; subtle paper-grain overlay via inline SVG noise.
- **Type**: `Fraunces Variable` for display/headings and italic accents with `SOFT 100 / WONK 1 / opsz 120` variation settings (e.g. hero italic "soil"), `Inter Variable` for body/UI. Verified fonts loaded via `document.fonts.check()`.
- **Icons**: Phosphor Icons webfont (regular + fill weights); no hand-written UI SVG icons. Hand-drawn SVG is used only for decorative illustration (botanical sprigs, product vessels, badge).

## Libraries (all vendored locally — page runs from `file://` with no network)

| Library | Version | Local path | Source URL (HTTP 200 on fetch) |
|---|---|---|---|
| Tailwind CSS Play CDN | 3.4.17 | `vendor/tailwind.min.js` | https://cdn.tailwindcss.com/3.4.17 |
| GSAP | 3.12.5 | `vendor/gsap.min.js` | https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js |
| GSAP ScrollTrigger | 3.12.5 | `vendor/ScrollTrigger.min.js` | https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js |
| Phosphor Icons (web, regular) | 2.1.1 | `vendor/phosphor/regular/style.css` + `Phosphor.woff2` | https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/regular/style.css |
| Phosphor Icons (web, fill) | 2.1.1 | `vendor/phosphor/fill/style.css` + `Phosphor-Fill.woff2` | https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/fill/style.css |
| Fraunces Variable (full axes, latin) | latest | `vendor/fonts/fraunces-latin-full-normal.woff2`, `fraunces-latin-full-italic.woff2` | https://cdn.jsdelivr.net/fontsource/fonts/fraunces:vf@latest/latin-full-normal.woff2 (italic likewise); axes verified with fontTools: `opsz`, `wght`, `SOFT`, `WONK` |
| Inter Variable (latin) | latest | `vendor/fonts/inter-latin-wght-normal.woff2` | https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-wght-normal.woff2 |

Tailwind is used for layout/typography utilities and a small semantic color config; component-level styling (organic radii, blobs, cards, cart, FAQ, etc.) lives in the inline stylesheet. GSAP drives the hero intro, ambient drift, marquee, scroll reveals, filter transitions, count-ups and carousel transitions; with `prefers-reduced-motion: reduce` all GSAP setup is skipped and content stays visible.

## Page structure

1. Announcement bar (shipping / refill message).
2. Sticky header: leaf-mark wordmark, 5 nav links, bag button with count badge, "Shop the shelf" CTA, mobile hamburger + dropdown menu.
3. Hero: eyebrow, serif H1 with italic terracotta "soil.", lede, two CTAs, three trust items; right: pebble-blob illustration with bottle and sage sprigs, spinning badge, floating rating chip and refill chip.
4. Value marquee (GSAP infinite scroll): 4 italic serif phrases with leaf marks.
5. "The shelf": heading + filter tabs (All 8 / Body 3 / Face 3 / Home 2) + 8 product cards rendered from a data array (illustrated vessel per product: bottle, jar, candle, bar), price, rating, tag, add-to-bag button.
6. "Botanical index": 4 ingredient tabs (Clary Sage, Calendula, Oat Straw, Rosehip) with arrow-key support and a panel showing origin, description, 3 fact columns, note and "Found in" chips.
7. "The evening ritual": 3 numbered step cards (Warm & cleanse → Press & nourish → Breathe & restore) with a dashed wavy connector.
8. "Our soil" deep-green band: refill story, 2 CTAs, 3 animated stats (18,400 / 31 / 96%) and a note.
9. "Field notes": testimonial carousel (3 quotes, prev/next buttons, counter "01 / 03", dots, avatar, product chip).
10. FAQ: 5-question accordion (one open at a time, `aria-expanded`, smooth `grid-template-rows` transition).
11. Newsletter card (terracotta, botanical art) with email validation messages.
12. Footer (4 link columns + address, social buttons, giant translucent "loam" wordmark, legal row).
13. Overlay UI: cart drawer (items, qty +/−, remove, subtotal, free-shipping note) with backdrop, Escape/close, focus return; add-to-bag toast.

## Interactions

- Product filter tabs (GSAP fade swap), add-to-bag (badge bump + toast), cart drawer (increment/decrement/remove, subtotal, free-shipping threshold text, Escape/backdrop close, `inert`/`aria-hidden` toggling).
- Ingredient tabs (click + Arrow keys; panel re-render with GSAP stagger).
- Testimonial carousel (prev/next, dots, counter, GSAP transition).
- FAQ single-open accordion; mobile hamburger menu (`aria-expanded`, `inert` when closed); sticky header scrolled state.
- Newsletter form validation (invalid and success messages, `aria-live`).

## Verification (Chromium 159 headless, driven over CDP, 2026-12-24)

- `preview.png` 1440×900 and `preview-390.png` 390×844 captured from `file://…/cases/organic/index.html` after real-time waits (hero intro finished, `h1` opacity 1) and inspected visually; mid-page captures for products, botanicals, ritual, soil, testimonials, FAQ, newsletter and footer were also reviewed.
- Network (CDP Network domain): HTML, both Phosphor CSS + both woff2, `tailwind.min.js`, `gsap.min.js`, `ScrollTrigger.min.js`, Inter woff2, Fraunces normal + italic woff2, and the inline SVG data URI all returned **200**; no failed requests. Only console output is Tailwind Play CDN's own "should not be used in production" notice.
- Layout: `documentElement.scrollWidth` = 1440 at 1440 viewport and 390 at 390 viewport (also after opening menu and cart); desktop H1 80.8px, mobile H1 43.2px; 8 product cards (264px wide desktop, 346px mobile).
- Fonts: `document.fonts.status === "loaded"`, `Fraunces Variable` and `Inter Variable` both `true`; Phosphor `::before` content non-empty (icon font active).
- Interaction script (all passed): filter Face → `Terracotta Clay Mask, Wild Oat Cleansing Balm, Rosehip Renewal Serum`, back to All → 8; add to bag → bag count 1, toast visible, drawer opens with 1 item, subtotal `$46`, +1 → `$92` and count 2, close works; ingredient tab → `Calendula`, `aria-selected=true`, panel `aria-labelledby="tab-calendula"`; testimonial next → `Marguerite T.`, `02 / 03`, dot 1 active; FAQ 2 opens and closes FAQ 1; newsletter invalid → error message, valid → success message; desktop menu toggle works; Escape closes cart; mobile menu opens (height 427px, doc width 390) and drawer is 390px wide with 1 item.
- Stats count up on scroll into view (screenshots show the in-progress values 18,358 → target 18,400; 31; 96%).
- Note for re-running screenshots: `chromium --screenshot --virtual-time-budget=…` does not advance GSAP's ticker, so the intro timeline stays at opacity 0 and the hero appears blank. Capture with CDP after wait ~3.5 s of real time (or `prefers-reduced-motion`), as done here.

## Files

- `index.html` — the whole site (inline CSS + JS; references `vendor/`).
- `preview.png` — 1440×900 landing screenshot.
- `preview-390.png` — 390×844 landing screenshot.
- `notes.md` — this file.
- `refs/ref-headspace-1440.png`, `refs/ref-bamford-1440.png` — captured reference screenshots.
- `vendor/` — Tailwind, GSAP, ScrollTrigger, Phosphor (CSS + woff2), Fraunces + Inter woff2.
