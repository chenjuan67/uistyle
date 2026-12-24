# neubrutalism — LOUDMOUTH case

Style: `neubrutalism` (新粗野主义 / Neubrutalism). A fictional monthly risograph zine + podcast + workshop print club, built as a one-page marketing site. No brand logos or copy were taken from any reference; only the style language is reused. Data colors come from the style entry: paper `#FFF3C4`, surface `#FF90E8`, accent `#FF6B6B`, ink `#111111`, muted `#3F3A2E`.

## References actually checked

1. **NeoBrutalism — shadcn/ui neobrutalist component system** — https://neobrutalism.com/ — fetched (`styles/app.css`, `styles/themes.css`) and rendered at 1440×900 with `/usr/bin/chromium --headless=new`; screenshot kept at `_ref/neobrutalism-ref.png`.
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

1. Theme switcher — four swatches set `body[data-theme]` (cream / bubblegum / ice / lime), updating `--paper --surface --hi`; active swatch gets `aria-pressed`; choice stored in `localStorage`.
2. Tabs — click or ←/→ arrows switch the three panels (`aria-selected`, roving `tabindex`, `aria-controls` / `role="tabpanel"`).
3. Billing toggle — Monthly / Yearly updates the three prices ($0 / $12→$9 / $39→$31) and the three billing notes.
4. Join `<dialog>` — opened by any "Join / Read / Listen / Book / Talk" CTA; native modal with backdrop + Esc; requires email and the consent checkbox; submit swaps the form for a lime success panel echoing the address; backdrop click closes.
5. Free-sample form — HTML5 email validation, then swaps the form for a lime success strip with the submitted address.
6. FAQ `<details>` accordion — the plus icon rotates 45° and the open card switches to the highlight colour.
7. Count-up stats — IntersectionObserver triggers a 1.3s ease-out count; skipped when `prefers-reduced-motion: reduce`.
8. Mobile menu — toggles `hidden`, `aria-expanded`, and the Phosphor list/x icon; closes on any menu link/button. Also hover wobble on stickers, hover-lift on cards, marquee pause on hover (all disabled under reduced motion).

## Acceptance (actual results, Chromium headless + CDP)

- **1440×900**: `/usr/bin/chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars --window-size=1440,900 --virtual-time-budget=6000 --screenshot=preview.png file://…/index.html`. Document `scrollWidth` 1440 == `innerWidth` 1440 (no horizontal overflow); 0 icons without a rendered glyph; fonts `Archivo Black`, `Space Grotesk`, `Phosphor`, `Phosphor-Fill` all `loaded`.
- **390×844**: `preview-390.png`; `scrollWidth` 390 == `innerWidth` 390; all grids collapse to one column (stats to 2×2); starburst stickers measured inside the viewport (CTA sticker wrapper spans 55–335px of 390); marquee overflows only inside its `overflow-hidden` band.
- **Computed styles**: `h1` = `"Archivo Black"` 86.4px; `.nb-btn` = `border: 3px solid rgb(0,0,0)`, `box-shadow: rgb(0,0,0) 5px 5px 0px 0px`, `border-radius: 0px`; `.nb-lg` card shadow `9px 9px 0px 0px`; section rules 3px black.
- **Network/CDP**: 16 local `file://` requests, 0 failed loads, 0 HTTP ≥ 400, 0 console/runtime errors; no external runtime requests. (The first pass found the fill font 404 — a `Phosphor-Fill.woff2` filename case mismatch — fixed and re-verified: 0 failures.)
- **Interaction checks via CDP**: theme ice → body background `rgb(191, 233, 255)` and pressed state `false,false,true,false`; yearly → prices `0|9|31` and notes `Billed yearly · save 20%`; tab Podcast → panel visible, Issues panel hidden, selected `tab-podcast`; ArrowRight from Issues selects and focuses `tab-podcast`; FAQ summary click toggles `open`; join dialog → `opened:true`, submit → success visible with `reader@example.com`, form hidden; sample form → success visible with `hi@example.com`; mobile menu → shown, `aria-expanded="true"`, icon `ph-x`; counter polled after load: `6,213 → 11,148 → 12,422 → 12,480`.
- **Limits**: membership/checkout/email are front-end mocks with no backend; footer social links are placeholders (`#top`); copy and names are fictional. Icons render from the vendored Phosphor font; no network is needed.

## Files

- `index.html` — the single-page site (inline Tailwind config, `<style>`, and JS; no build step).
- `notes.md` — this file.
- `preview.png` — 1440×900 headless screenshot of the first viewport.
- `preview-390.png` — 390×844 headless screenshot of the first viewport.
- `_ref/neobrutalism-ref.png` — reference screenshot of https://neobrutalism.com/ (1440×900).
- `vendor/` — Tailwind Play build, Phosphor Regular/Fill CSS + woff2, Archivo Black and Space Grotesk woff2.
