# Flat Design 2.0 — case site: "Lattice"

A fictional collaborative-whiteboard product (name, copy, customers, quotes and metrics are invented). The page implements the `flat2` entry of the atlas: pure colour blocks, no gradients, no shadows, 2–4 px radii, geometric illustration, bold sans-serif headlines, high-contrast bright accents on white.

## References (fetched and screenshotted 2026-12-24)

- https://workspace.google.com/ — HTTP 200, HTML fetched (1.5 MB) and screenshotted at 1440×900 with headless Chromium.
  Observed: white canvas with a large solid blue announcement bar; heavy near-black headline; one solid blue CTA button with 4–6 px corners; flat solid colour circles as illustration; generous whitespace, no card shadows or gradients anywhere in the hero.
- https://trello.com/ — HTTP 200, HTML fetched and screenshotted at 1440×900.
  Observed: dark-navy bold headline on white; solid rectangular blue "Get Trello for free" button; flat overlapping orange and purple parallelogram colour blocks behind the product mock; flat vector product illustration drawn in solid fills; no elevation, no blur.
- https://open.spotify.com/ (spotify.com redirect) — HTTP 200 and screenshot captured, used only as a sanity check of the solid-colour-block / bold-type language; not imitated further.

No brand logos, copy, or assets were copied; only the style language (flat blocks, bold type, 4 px corners) was reused.

## Style features implemented

- Tokens from the atlas: background `#FFFFFF`, surface `#F5F7FB`, text `#0B1B3A`, muted `#44506A`, accent `#0066FF`, radius `4px`, font Inter. Supporting flat palette: `#FF5A1F`, `#FFD23F`, `#00A878`.
- No decorative `box-shadow` (only keyboard focus rings) and no gradient fills on buttons or headings; the only gradient anywhere is the 1 px dotted canvas grid.
- Elevation is expressed purely with solid colour blocks and 2 px dark outlines; hero board, sticky note and cursor tag are flat planes.
- Geometric hero illustration: solid circle, rotated square, triangle, and a three-column "board" mock built from colour blocks — an inline SVG carries the abstract shapes (decoration only); every UI icon comes from Bootstrap Icons.
- Bold Inter (800/900) tight-tracked display headlines; kicker labels in uppercase with letter-spacing; solid buttons (blue / navy / yellow / white) with 4 px corners.
- High-contrast bright colour blocks: blue stat band, blue CTA band with solid yellow accent shapes, yellow highlight on the hero headline word, yellow sticky note.

## Libraries (all vendored locally; page runs from `file://` with no network)

| Library | Version | Local path | Source |
|---|---|---|---|
| Bootstrap CSS | 5.3.3 | `vendor/bootstrap.min.css` | https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css |
| Bootstrap JS bundle (Popper included) | 5.3.3 | `vendor/bootstrap.bundle.min.js` | https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js |
| Bootstrap Icons | 1.11.3 | `vendor/bootstrap-icons.css`, `vendor/fonts/bootstrap-icons.woff2`, `vendor/fonts/bootstrap-icons.woff` | https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css (+ `/font/fonts/…`) |
| Inter variable (latin) | latest | `vendor/fonts/inter-var-latin.woff2` | https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-wght-normal.woff2 |

Used for: grid/container utilities, navbar + collapse (mobile menu), pill tabs (`data-bs-toggle="pill"`), accordion, modal, form validation styles, spacing utilities; 83 Bootstrap Icons glyphs across nav, hero note, feature tiles, integration tiles, check lists, pricing and footer.

## Page structure

1. Solid blue announcement bar.
2. Sticky white navbar: 4-section square brand mark, 4 links, Sign in + "Start free trial" (collapses to a hamburger menu below 992 px).
3. Hero on `#F5F7FB`: yellow kicker, H1 "Plan it together. Ship it faster." (last word in a solid blue block), muted subcopy, two flat CTAs, three check-mark notes; right side is the geometric board illustration (grid shapes SVG + three-column board mock + yellow sticky note + orange cursor tag "Maya").
4. Trust strip: "Trusted by 12,000+ product teams" with six fictional wordmarks (Bootstrap Icons glyphs, no real logos).
5. Blue stat band: 12,000+ / 4.8/5 / 38% / 99.95%.
6. "One canvas, every ritual": four pill tabs (Plan, Sketch, Track, Present), each with its own flat visual (kanban, sketch canvas, status table with progress bars, presentation frame) and bullet copy.
7. Feature band (surface): six white cards on a 3-column grid — live cursors, instant templates, smart sticky notes, ship-ready exports, comments, SSO/guest controls — each with a coloured 44 px icon tile.
8. Integrations: heading + 6 flat brand-icon tiles (Slack, Google Drive, GitHub, GitLab, Trello, Dropbox) in a 6/3/2-column grid.
9. Pricing (surface): monthly / annual toggle, three cards (Starter $0, Team 12→9, Business 24→19), dark navy "Most popular" card; each button opens the signup modal with the plan preselected.
10. Testimonials: three surface cards with star rows (Bootstrap Icons) and flat initial avatars.
11. FAQ: five-item Bootstrap accordion, first item open.
12. CTA band: solid blue with circle/square decoration shapes and an inline email form.
13. Footer (surface): brand + social icon tiles, three link columns, legal row with dynamic year.
14. Signup modal (Bootstrap): email + plan select + demo note; submit shows a toast and closes.

## Interactions

- Feature tabs: Bootstrap pill tabs switch the four panels (`aria-selected`, only one visible).
- Pricing billing toggle: monthly ↔ annual rewrites both prices and the billing note, updates `aria-pressed`.
- FAQ accordion: single-open collapse with plus/chevron indicator.
- Signup modal: opens from nav, hero, CTA and pricing buttons; plan is preselected from the clicked button; focus moves to the email field; demo submit validates and toasts.
- CTA email form: validates, toasts, clears.
- Mobile menu: collapse toggles, closes after a section link is tapped.

## Verification

- `preview.png` (1440×900) and `preview-390.png` (390×844) rendered by Chromium headless from `file://…/cases/flat2/index.html` with `--virtual-time-budget=6000`, both inspected. Full-page 1440×7200 and 390×12000 captures plus 390 section crops (tabs, features, pricing, CTA) were inspected during review.
- CDP run (Chromium `--headless=new`, remote debugging, `Emulation.setDeviceMetricsOverride`): 10 requests, 0 failed, 0 HTTP ≥ 400, 0 console errors/warnings; Inter loaded (`document.fonts.check('16px Inter') === true`), 83 Bootstrap Icons glyphs rendered, 1 decorative inline SVG.
- Layout: 1440 → `scrollWidth 1425 ≤ innerWidth 1440`; 390 → `scrollWidth 390 == innerWidth 390`, body width 390, H1 40 px. Only flagged elements at 390 are two CTA-band decoration circles clipped by the band's `overflow: hidden` (decorative, no scrollbar).
- Tabs: Plan → Sketch → Track → Present → Plan, each click sets the matching `.tab-pane.active` and `aria-selected="true"`.
- Pricing: annual `9 / 19` with "billed yearly" note → monthly `12 / 24` with "billed monthly" note and `aria-pressed="true"` → back to annual `9 / 19`.
- FAQ: open item `q1` → click `#q3` → only `q3` stays open, `aria-expanded="true"`.
- Modal: Team card click → modal `show`, plan select = `Team`, `body.modal-open`, focus on `suEmail`; submit with valid email closes the modal and shows toast "Demo only — we would set up a Team workspace for maya@northwind.studio"; reopened then closed via close button, `body` class cleared.
- CTA form submit → toast "Demo only — no email was sent to ops@harborline.co", field cleared.
- Mobile menu: toggler click adds `show` and sets `aria-expanded="true"`; clicking "Features" closes it and scrolls to that section.

## Files

```
index.html            single-file page (Bootstrap classes + custom CSS + inline JS)
vendor/               bootstrap.min.css, bootstrap.bundle.min.js, bootstrap-icons.css, fonts/ (bootstrap-icons.woff2/.woff, inter-var-latin.woff2)
preview.png           1440×900 hero screenshot
preview-390.png       390×844 hero screenshot
notes.md              this file
```
