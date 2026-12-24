# claymorphism — case notes

Style id: `claymorphism` (Claymorphism / 黏土拟态). Mode: light. Group: exp.
Original product: **Pippin** — a fictional habit app for kids aged 4–9 (all copy, pricing, child profiles and the "Pip" sprout mascot are original; no brand assets, copy or illustrations were reused).

Entry point: `index.html` — single static page, no build step, opens over `file://`. All dependencies are vendored; the page makes **zero** external requests.

## References actually checked

Screenshots captured with Chromium 159 headless at 1440×900 are saved in `refs/`.

| Reference | URL | What was observed | Evidence |
|---|---|---|---|
| clay.css official demo | https://codeadrian.github.io/clay.css/ | Inflated coral card with ~40px radius, a wide white top-left gloss streak, inset bottom shading plus a large soft colored drop shadow; a stacked white sheet underneath; pill CTA with lighter top / darker bottom lip; chunky soft-3D rocket illustration. Its CSS implements the look as one outset + two inset shadows (`--clay-shadow-outset`, `--clay-shadow-inset-primary`, `--clay-shadow-inset-secondary`). | `refs/ref-claycss.png` |
| Joon (kids' routine app) | https://joonapp.io/ | White/lilac pastel canvas, tilted floating phone cards with heavy soft shadows, scattered circle dots, oversized pill button, rounded geometric type and friendly characters — confirms pastel "soft 3D" language in a kids/ADHD product. | `refs/ref-joon.png` |
| Duolingo | https://www.duolingo.com/ | Saturated chunky button with a darker bottom lip (tactile press affordance), big radii, rounded display type, playful mascot illustration. Listed in the style data as the reference. | `refs/ref-duolingo.png` |

Style language reused: pastel pink/lilac/sky/mint/butter gradients, 24–44px super-rounded cards, white top-left gloss + inset bottom shading + colored outer shadow, pill buttons with a 3D lip, rounded Nunito type, clay mascot and scattered rounded decorations.

## Libraries (all vendored, verified on npm + jsDelivr)

| Library | Version / license | Source (CDN, 200 OK) | Local path | How it is used |
|---|---|---|---|---|
| claymorphism-css | 1.0.5, MIT (npm `claymorphism-css`, 550★ upstream) | https://cdn.jsdelivr.net/npm/claymorphism-css@1.0.5/dist/clay.css | `vendor/clay.css` | `.clay` class on 38 nodes (nav, quest card, chips, stats, steps, features, parent card, pricing, FAQ, CTA band, modal, icon buttons). Per-element CSS variables override `--clay-background`, `--clay-border-radius` (22–44px) and the three shadow layers. A small `.clay-gloss` pseudo-element adds the top-left specular streak on top. |
| GSAP | 3.12.5 | https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js | `vendor/gsap.min.js` | Floating mascot/chip bob loops, hover bounce (`scale 1.025`) and press squash on cards/buttons, quest pop, progress-ring tween, confetti, modal pop-in, tab chart bar entrance, success badge. |
| @phosphor-icons/web | 2.1.1 | https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/… | `vendor/phosphor/regular_style.css` + `regular_Phosphor.woff2`, `fill_style.css` + `fill_Phosphor-Fill.woff2` | Every UI icon (nav, chips, quests, feature/steps, tab faces, pricing ticks, FAQ plus, modal, footer). Font URLs rewritten to the local files. No hand-written UI SVG icons; the only inline SVG shapes are the original Pip mascot and the SVG progress rings (data visualisation). |
| @fontsource-variable/nunito | 5.1.1 | https://cdn.jsdelivr.net/npm/@fontsource-variable/nunito@5.1.1/files/nunito-latin-wght-normal.woff2 | `vendor/fonts/nunito-latin-wght-normal.woff2` | Self-hosted `@font-face` "Nunito", weight 200–1000; rounded type per the style tokens. |

No Tailwind was needed because a maintained claymorphism library exists and was used directly.

## Page structure

1. **Fixed clay nav** — sparkle logo, anchor links, sound toggle, "Try it free" pill.
2. **Hero** — original headline "Small steps. Big giggles.", lede, CTAs, family/rating trust row; right column: Pip mascot, decorative clay tiles, floating "7-day streak" / "120 stars" chips, and a live **Today's quests** card with an SVG progress ring and three tap-to-complete quests.
3. **Stats strip** — 180k+ families, 4.9 rating, 2.3M quests, 0 ads (truthful static figures for this fictional product).
4. **How it works** — three step cards with numbered ghost digits.
5. **Why families stay** — four feature cards (8-minute quests, kid-safe, stickers, offline).
6. **Grown-ups** — copy + two child-profile tabs (Mia / Theo); the dashboard card swaps a 7-day bar chart, progress ring, streak and personal note.
7. **Pricing** — Sprout ($0) and Family ($4.99/mo) clay cards.
8. **FAQ** — five native `<details>` accordions.
9. **CTA band** — mascot + "Ready for a softer start?" + trial CTA.
10. **Footer** and a **trial `<dialog>`** with email validation and a success state.

## Interactions

- **Quest check-in**: toggling quests updates the ring (`stroke-dashoffset`) and count, swaps the status note, plays a Web Audio blip; completing all three triggers a chime, card wiggle and 18 clay confetti dots (cleaned up); Reset restores 0/3.
- **Child profile tabs**: click (or ArrowLeft/ArrowRight) swaps name, streak, 7 bars, ring value, note; ARIA `role=tab` / `aria-selected` maintained.
- **Trial modal**: all hero/nav/pricing/band CTAs open `<dialog>` with the chosen plan; invalid email shows an inline error and `aria-invalid`; a valid email flips to the success panel; close button, "Maybe later", Esc and backdrop all close it.
- **Sound toggle**: switches `ph-speaker-high` / `ph-speaker-slash`, updates `aria-pressed`/label, plays a short Web Audio sparkle (no audio files). Audio graph only created inside a real user gesture.
- Hover/press bounce via GSAP; FAQ accordion; `prefers-reduced-motion` disables GSAP loops (unclassed CSS still works).

## Verification

Chromium 159 headless (`--headless=new`), plus a CDP script that emulated devices, clicked controls and read back state.

- **Screenshots**: `preview.png` — 1440×900, `file://`, `--virtual-time-budget=8000`; `preview-mobile.png` — 390×844, same method. Both reviewed with the image tool; full-page captures (1440×4669, 390×7527) reviewed section by section.
- **Layout**: desktop `innerWidth 1440 / scrollWidth 1440 / scrollHeight 4601`; mobile CDP emulation (390×844, `mobile:true`) `innerWidth 390 / scrollWidth 390 / scrollHeight 7527`. A DOM sweep found **0** elements crossing the left/right viewport edges at either width. Mobile modal measured 352px wide at x=19–371 inside the 390px viewport.
- **Assets / libraries**: Nunito, Phosphor and Phosphor-Fill fonts all report `loaded` (`document.fonts.check` true); an icon glyph measures 19px wide; 38 `.clay` nodes carry the library shadow (e.g. quest card: `0 32px 48px -20px…` + 32px radius); GSAP 3.12.5 present; all referenced vendor files exist; **no** `http(s)://` resource URLs in the page and **zero** console errors/warnings or failed requests during the CDP session.
- **Interaction assertions (all passed)**: quest 1 → count `1`, note updated, `aria-pressed=true`; all 3 → count `3`, `is-complete`, 18 confetti pieces, 0 left after 1.6s, ring animating to full; reset → `0/3`, not complete. Theo tab → `Theo's week`, `4-day streak`, 7 bars, note mentions 12 of 21, ARIA selected toggles. Sound toggle → pressed/icon flips both ways. Modal → opens with plan label and email focus; `not-an-email` shows the error and keeps the form; `mia@example.com` shows success; close closes. FAQ opens on summary click. Hovering a feature card yields `matrix(1.025…)`.
- **Reference fidelity**: preview reviewed against the three reference screenshots — pastel gradient canvas, chubby cards with 24–44px radii, top-left white gloss, inset bottom shading, colored soft drop shadows, tactile pill buttons with bottom lip, rounded Nunito type, mascot + candy-like floating chips.
