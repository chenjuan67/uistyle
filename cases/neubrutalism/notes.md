# neubrutalism — LOUDMOUTH case

Style: `neubrutalism` (新粗野主义 / Neubrutalism). A fictional monthly risograph zine + podcast + workshop print club, built as a one-page marketing site. No brand logos or copy were taken from any reference; only the style language is reused. Data colors come from the style entry: paper `#FFF3C4`, surface `#FF90E8`, accent `#FF6B6B`, ink `#111111`, muted `#3F3A2E`.

## References actually checked

1. **NeoBrutalism — shadcn/ui neobrutalist component system** — https://neobrutalism.com/ — fetched (`styles/app.css`, `styles/themes.css`) and rendered at 1440×900 with `/usr/bin/chromium --headless=new`; screenshot kept at `refs/neobrutalism-ref.png`.
   - Observed in the rendered page: pale cream ground (`#FFF7E8`-ish), heavy black sans display over two tightly leaded lines, a flat yellow highlight bar behind one headline word, square 0-radius outlined cards and buttons, black 2–3px borders, a bold uppercase nav, a yellow square "Sign in" button, and a square icon-button tile inline in the nav.
   - Observed in its CSS: `--border:#000`; `border:2px solid var(--border)` on cards, inputs and buttons; hard, blur-free shadows `box-shadow:2px 2px 0 0 var(--shadow-color)`, `3px 3px`, `4px 4px`, `6px 6px`, `8px 8px`; shadow tokens are applied as border + flat fill + offset shadow.
2. **Gumroad** — https://gumroad.com/ — fetched HTML and its `design-*.css` (both 200). Its brand tokens confirm the pink/yellow loud palette (`--color-pink:#ff90e8`, `--color-yellow:#f1f333`), but its current CSS also mixes small radii and pills, so only the two flat colour tokens were reused; the hard-border / hard-shadow language comes from reference 1.
3. Supporting descriptions of the style (thick 2–4px outlines, 0-blur offset shadows, 2–4 saturated flat fills, shadow tiers 3/5/8px that grow on hover and press on click) from https://neobrutalism.com and LogRocket, used to derive the interaction rules below.

## Style rules applied

- 3px solid black borders on every card, button, input, tab and sticker; 0px radius everywhere.
- Hard offset shadows only — 3px (badges/small controls), 5px (cards/buttons), 9px (hero cards, dialog, pricing highlight card); no blur, no gradients.
- Buttons lift on hover (shadow grows to 7px, element moves −2px) and press into the shadow on `:active` (translate 4px, shadow 1px).
- Flat saturated fills from the tokens plus supporting yellow `#FFD43B`, blue `#8AD8FF`, lime `#C7F464` and white card surfaces; the whole page is one flat colour, sections separated by 3px black rules and inverted black bands.
- Display type: **Archivo Black**, uppercase, tight leading (`0.82–0.95`) and negative tracking; body/UI: **Space Grotesk** 500–700. Buttons, eyebrows, tabs, badges are uppercase bold.
- Sticker vocabulary: tilted tags (`--rot`), CSS clip-path starbursts ("NEW ISSUE!", "FREE", "MOST LOUD"), a black ticker marquee, hard-shadow stat strip, and a CSS-drawn zine cover (type, colour blocks, barcode bars) — no stock imagery.
- Hover wobble keyframes on stickers (≈±6° + 1.05 scale), hover-lift on cards, press states on buttons/tabs/swatches.

## Themes — light (default) and dark (2026-12-24)

- **Contract** — `<html lang="en" data-theme="light">` is the theme source of truth (attributes on `<body>` are reserved for the paper colourway, see below). An inline `<head>` script resolves before first paint: stored `atlas-theme:neubrutalism` in `localStorage`, else `prefers-color-scheme: dark`. The header's square theme button carries `[data-theme-toggle]`, a moon / sun Phosphor icon and an `aria-label` that flips between “Switch to dark theme” and “Switch to light theme”. Dark tokens live only under `html[data-theme="dark"]`.
- **One token set** — every colour in the Tailwind config is now `rgb(var(--…-rgb) / <alpha-value>)`: `paper`, `surface`, `accent`, `hi`, `ink`, `muted`, plus `white` → `--panel`, `black` → `--edge`, and the fixed accents `pink`, `yellow`, `coral`, `blue`, `lime`, `cream`. So `bg-white`, `border-black`, `text-paper/80`, `bg-yellow` etc. all follow the theme; component CSS uses `var(--edge)`, `var(--panel)`, `var(--ink)`, `var(--scrim)` instead of `#000/#fff/#111`. The colourway swatches are now `body[data-palette]` (and `localStorage["loudmouth-palette"]`, with one-time read of the old `loudmouth-theme` key), with dark counterparts for bubblegum / ice / lime.
- **How the dark palette was derived** — the style's identity is the 3px hard outline, 0px radius, hard offset shadow and flat saturated fills, so dark changes only the polarity of those roles. Page paper `#FFF3C4` → `#14120E`; panel (was `bg-white`) → `#211D17`; ink `#111111` → `#F4EEDD`; muted `#3F3A2E` → `#CFC6B2`; the edge colour used by every 3px border and hard shadow `#000` → `#F4EEDD` (borders and shadows stay fully opaque, blur-free and 3/5/9px). Saturated fills are darkened to 600/700-level equivalents so light text keeps ≥ 4.6:1: surface pink `#6E2E63`, yellow/hi `#5E4A0D`, coral `#7E3A32`, blue `#1F4E63`, lime `#3A5A1D`, cream `#3A3324`. Contrast measured: ink on paper 16.1:1, on surface 8.1:1, on yellow 7.4:1, on blue 7.8:1; muted on the accent fills 4.65–5.5:1.
- **Dark reference checked** — https://neobrutalism.com/styles/app.css and `styles/themes.css` (fetched 2026-12-24, both HTTP 200): the `.dark` blocks set `--background: oklch(14.5% 0 0)` (near-black), `--foreground: oklch(98.5% 0 0)`, `--card: oklch(20.5% 0 0)`, and each colourway's dark `--primary` uses the 600-level colour with a 50-level foreground. That is the pattern used here: near-black page, slightly lighter panel, light ink for text/borders, and darkened colour fills. The light-only `refs/neobrutalism-ref.png` remains the light reference; the dark tokens were checked from the fetched stylesheets rather than a second screenshot.

## Libraries (all vendored; page runs offline from `file://`)

| Library | Version | Local path | Source |
|---|---|---|---|
| Tailwind CSS (Play CDN build) | 3.4.17 | `vendor/tailwindcss-play.js` | `https://cdn.tailwindcss.com/3.4.17` |
| Phosphor Icons — Regular | 2.1.1 | `vendor/phosphor/regular.css`, `vendor/phosphor/Phosphor.woff2` | `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/regular/` |
| Phosphor Icons — Fill | 2.1.1 | `vendor/phosphor/fill.css`, `vendor/phosphor/Phosphor-Fill.woff2` | `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/fill/` |
| Archivo Black (latin, 400) | @fontsource 5.2.5 | `vendor/fonts/archivo-black-latin-400-normal.woff2` | `https://cdn.jsdelivr.net/npm/@fontsource/archivo-black@5.2.5/files/` |
| Space Grotesk (latin, variable) | @fontsource-variable 5.2.5 | `vendor/fonts/space-grotesk-latin-wght-normal.woff2` | `https://cdn.jsdelivr.net/npm/@fontsource-variable/space-grotesk@5.2.5/files/` |

- Tailwind config (inline after the Play script) defines `paper/surface/accent/hi` as CSS variables so the theme switcher works, plus fixed `pink/yellow/coral/blue/lime/cream` tokens, `font-display` / `font-sans`, `shadow-nb` 5px, `shadow-nb-sm` 3px, `shadow-nb-lg` 9px, and 0 radius. Component classes (`.nb`, `.nb-sm`, `.nb-lg`, `.nb-btn`, `.nb-input`, `.tab`, `.seg`, `.swatch`, `.eyebrow`, `.link-arrow`, `.marquee`, `.wiggle`, `.burst`, `.faq`) live in the inline `<style>` in `index.html`.
- The Phosphor CSS was vendored with the `src` reduced to the single local `woff2` (the `fill` face renamed to `Phosphor-Fill` so both weights can load side by side).
- Icons are Phosphor `<i class="ph …">` / `<i class="ph-fill …">` (87 nodes; all class names checked against the vendored CSS). No hand-written icon SVGs; the only SVG is the data-URI favicon (brand mark).
- Considered and skipped: `@mangarosa/simple-neubrutalism@1.0.3` (a real neubrutalism CSS lib, but `UNLICENSED` and its dist ships a JS loader) and `@01sadra/tailwind-neobrutalism` (needs a Tailwind build step). With no reliable drop-in library for a no-build static page, the allowed Tailwind Play CDN + Phosphor route is used with the reference tokens above.

## Page structure (`index.html`)

1. Black ticker marquee (announcements) → sticky header: pink bordered wordmark sticker, nav, 4 theme swatches, yellow "Join the club" CTA, mobile menu button.
2. Hero: eyebrow stickers, `PRINT LOUD. / SHIP WEIRD.` (second line on a yellow bordered highlight block), copy, two CTAs, trust bullets, and a tilted zine-cover mock (Issue 24 "Night Shift": type, blue block, white sticker tile, CSS barcode, tilted sticker tags, starburst).
3. Stat strip (white, 4 cells with internal 3px rules): 12,480 members / 24 issues / 96 podcast episodes / 38 workshops — animated count-up.
4. "Inside every issue": four hard-shadow feature cards (48 riso pages / fold-out poster / sticker sheet / podcast unlock) with Phosphor icon tiles.
5. "Latest drops": pink band with an ARIA tablist — Issues / Podcast / Workshops, three cards each (Issue 24 Night Shift, Issue 23 Secondhand, Issue 22 Wet Paint; Ep. 96–94; Riso 101, Hand-bound & loud, Poster night), card CTAs open the join dialog.
6. Black "house rules" band: "No gradients. No beige. Just ink, paper & opinions." + five token tags.
7. Membership: monthly/yearly segmented toggle; Reader ($0), Club ($12 / $9 yearly, pink highlight card with tilted "Most loud" badge, 9px shadow), Studio ($39 / $31).
8. Yellow testimonial band (3 hard-shadow quote cards with initial tiles), FAQ split layout (5 native `<details>` accordions) and a free-sample CTA (blue card, email form, "Issue 00 — The Taster" cover + "FREE" starburst), then black footer.

## Interactions (all verified)

1. Light / dark theme toggle — header button flips `html[data-theme]`, swaps the moon/sun icon, updates `aria-label`, stores `atlas-theme:neubrutalism`. Persists across reloads. This is separate from the colourway swatches.
2. Colourway switcher — four swatches set `body[data-palette]` (cream / bubblegum / ice / lime), updating `--paper --surface --hi --accent` in light and their dark counterparts in dark; active swatch gets `aria-pressed`; choice stored in `localStorage["loudmouth-palette"]`. Below `sm` the header swatches collapse into the mobile menu (same buttons, same handler).
3. Tabs — click or ←/→ arrows switch the three panels (`aria-selected`, roving `tabindex`, `aria-controls` / `role="tabpanel"`).
4. Billing toggle — Monthly / Yearly updates the three prices ($0 / $12→$9 / $39→$31) and the three billing notes.
5. Join `<dialog>` — opened by any "Join / Read / Listen / Book / Talk" CTA; native modal with backdrop + Esc; requires email and the consent checkbox; submit swaps the form for a lime success panel echoing the address; backdrop click closes.
6. Free-sample form — HTML5 email validation, then swaps the form for a lime success strip with the submitted address.
7. FAQ `<details>` accordion — the plus icon rotates 45° and the open card switches to the highlight colour (theme-aware `--hi`).
8. Count-up stats — IntersectionObserver triggers a 1.3s ease-out count; skipped when `prefers-reduced-motion: reduce`.
9. Mobile menu — toggles `hidden`, `aria-expanded`, and the Phosphor list/x icon; closes on any menu link/button. Also hover wobble on stickers, hover-lift on cards, marquee pause on hover (all disabled under reduced motion).

## Acceptance (actual results, Chromium headless + CDP)

- **Screenshots (regenerated 2026-12-24, shared `shot.mjs`)**: `preview.png` = 1440×900 light (primary/default, same as `preview-light.png`), `preview-light.png`, `preview-dark.png` (1440×900 dark), `preview-390.png` (390×844 light).
- **Responsive**: `scrollWidth === innerWidth` at 1440, 1280, 1024, 768, 390 and 360; no element crosses the viewport edge in light or dark. The only wide content is the ticker, which sits inside its `overflow-hidden` band. The new theme button is a 3px-bordered square like the menu button; the four colourway swatches are hidden below `sm` and repeated in the mobile menu so the 360px header (brand + theme + menu) does not overflow.
- **Theme**: head resolver picks `light`/`dark` from `prefers-color-scheme`, body background is `rgb(255,243,196)` light vs `rgb(20,18,14)` dark, borders/shadows compute to `rgb(0,0,0)` vs `rgb(244,238,221)` with 3px solid / 5px 5px 0 0px, and clicking `[data-theme-toggle]` flips `html[data-theme]` and persists across reload (`localStorage["atlas-theme:neubrutalism"]`). 0 console errors in both themes.
- **1440×900**: 0 icons without a rendered glyph; fonts `Archivo Black`, `Space Grotesk`, `Phosphor`, `Phosphor-Fill` all `loaded`.
- **390×844**: all grids collapse to one column (stats to 2×2); starburst stickers measured inside the viewport (CTA sticker wrapper spans 55–335px of 390); marquee overflows only inside its band.
- **Computed styles**: `h1` = `"Archivo Black"` 86.4px; `.nb-btn` = `border: 3px solid rgb(0,0,0)`, `box-shadow: rgb(0,0,0) 5px 5px 0px 0px`, `border-radius: 0px`; `.nb-lg` card shadow `9px 9px 0px 0px`; section rules 3px black.
- **Network/CDP**: 16 local `file://` requests, 0 failed loads, 0 HTTP ≥ 400, 0 console/runtime errors; no external runtime requests. (The first pass found the fill font 404 — a `Phosphor-Fill.woff2` filename case mismatch — fixed and re-verified: 0 failures.)
- **Interaction checks via CDP**: colourway ice → body background `rgb(191, 233, 255)` and pressed state `false,false,true,false`; yearly → prices `0|9|31` and notes `Billed yearly · save 20%`; tab Podcast → panel visible, Issues panel hidden, selected `tab-podcast`; ArrowRight from Issues selects and focuses `tab-podcast`; FAQ summary click toggles `open`; join dialog → `opened:true`, submit → success visible with `reader@example.com`, form hidden; sample form → success visible with `hi@example.com`; mobile menu → shown, `aria-expanded="true"`, icon `ph-x`; counter polled after load: `6,213 → 11,148 → 12,422 → 12,480`.
- **Limits**: membership/checkout/email are front-end mocks with no backend; footer social links are placeholders (`#top`); copy and names are fictional. Icons render from the vendored Phosphor font; no network is needed.

## Files

- `index.html` — the single-page site (inline Tailwind config, `<style>`, and JS; no build step).
- `notes.md` — this file.
- `preview.png` — 1440×900 light screenshot of the first viewport (primary theme).
- `preview-light.png`, `preview-dark.png` — 1440×900 light / dark screenshots.
- `preview-390.png` — 390×844 light screenshot of the first viewport.
- `refs/neobrutalism-ref.png` — reference screenshot of https://neobrutalism.com/ (1440×900).
- `vendor/` — Tailwind Play build, Phosphor Regular/Fill CSS + woff2, Archivo Black and Space Grotesk woff2.
