# Bento Grid — case notes

## Product concept
**Cove** — a fictional AI workspace (notes, docs, tasks, team memory). The page is a complete marketing homepage, not a tile demo.

## References (checked on 2026-12-24)

1. **Linear — https://linear.app/**
   - Fetched HTML (780,808 bytes) and viewed headless screenshots (1440×1000 and 1440×4200) of the live page.
   - Bento cards are driven by inline CSS variables on the card group:
     - `--bento-columns: 1fr 1fr 1fr; --bento-row-height: 440px`
     - `--bento-columns: 2fr 1fr; --bento-row-height: 640px`
     - `--bento-columns: 1fr 1fr; --bento-row-height: 560px` and `640px`
   - Radius token found in page CSS: `--app-radius: 20px`.
   - Visible pattern: uneven-width rows (3-up feature tiles, then a 2fr/1fr bento with UI mocks), one idea per tile, short bold title + muted description, small "→" affordance, white quote tiles on a dark canvas.
2. **Apple iPhone — https://www.apple.com/iphone/**
   - Fetched HTML (426,208 bytes) and `overview.built.css` (597,539 bytes); viewed headless screenshot (1440×1000).
   - Tile system classes: `tile-rounded`, `tile-padding`, `card-container`, `card-headline`, `card-image`, `card-body`, `card-label`, `card-hover`, `tile-button`, `card-copy`.
   - Radius values: `--sk-tile-border-radius: 28px`, with `.tile-rounded{isolation:isolate;clip-path:inset(1px round var(--sk-tile-border-radius,28px))}` fallback 18px.
   - Visible pattern: large 28px-radius cards, huge tight-tracked headline, generous padding, calm single-feature storytelling.
3. Search context confirmed the same pattern is standard on Vercel/Supabase-style product pages (asymmetric CSS grid, 1px borders, 24px gaps, arrow links). Vercel HTML was fetched but the relevant CSS is in external chunks; only the Linear and Apple evidence above was relied on for values.

## Style translation into this case
- Canvas `#F5F5F7`, white tiles `#FFFFFF`, text `#111111`, muted `#6E6E73`, border `1px rgba(0,0,0,.06)`, accent `#6366F1`.
- Radii: 24px for standard tiles, 28px for the dark hero tile and feature/CTA panels (Apple's 28px), 16–20px for inner elements.
- Gaps: 16px mobile, 20px desktop (`gap-4 lg:gap-5`).
- 12-column desktop grid with mixed spans: 7×2 dark AI tile, 5-col chart, 3-col calendar, 2-col task list, 4-col quick actions, 3-col avatars, 5-col integrations, 7-col quote, 5-col stat tile.
- Soft radial gradients, one dark "hero" tile with gradient glow, pastel icon chips, short bold labels, Apple-like tight-tracked headline.
- A light-only base plus an optional dark theme (CSS variables) toggled from the header.
- No brand logos or source copy reused; product, copy, names, and quotes are original.

## Libraries (all vendored locally, no runtime network)
| Library | Version | Local path | Source |
|---|---|---|---|
| Tailwind CSS (Play CDN build) | 3.4.17 | `vendor/tailwind.min.js` (407,279 B) | `https://cdn.tailwindcss.com/3.4.17` |
| Lucide icons (UMD) | 0.469.0 | `vendor/lucide.min.js` (358,106 B) | `https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js` |
| Chart.js (UMD) | 4.4.7 | `vendor/chart.umd.js` (205,615 B) | `https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js` |
| Inter variable font | Fontsource latest | `vendor/inter-var.woff2` (48,368 B) | `https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/latin-wght-normal.woff2` |

Icons are Lucide only (no hand-written SVG icons; the favicon is a tiny brand mark).

## Page structure
1. Sticky translucent header — brand mark, Product/Features/Customers anchors, theme toggle, Sign in, Get started; hamburger + mobile menu.
2. Hero — "New" pill, two-line headline with gradient second line, subcopy, primary/secondary CTAs, avatar stack + star rating + "Loved by 12,000+ teams".
3. Bento grid (`#product`, 9 tiles, 8 distinct sizes):
   - Dark AI tile (7 cols × 2 rows): prompt mock, answer card, 3 clickable suggestion chips.
   - Writing-momentum tile (5 cols): KPI 1,284 words +24% + Chart.js bar chart (today highlighted).
   - December 2026 calendar (3 cols): 31 day buttons, 4 event dots, clickable agenda line.
   - Today task list (2 cols): 4 toggleable tasks, live count and progress bar.
   - Quick actions (4 cols): New note / Record / AI summary / Share, each updating a live status line.
   - Live collaboration (3 cols): avatar group with online count.
   - Integrations (5 cols): 6 Lucide icon chips + link.
   - Quote (7 cols): pastel gradient card, 5 stars, quote, attribution.
   - Enterprise stat (5 cols): 99.99% uptime + 4 capability checks.
4. Features section with 3 tabs — Capture / Connect / Recall — each tab swaps a two-column panel (icon, headline, description, 3 bullets, product mock: waveform + transcript, linked tasks, answer with sources).
5. Dark CTA panel with email form and inline validation response.
6. Four-column footer with brand, link groups, status line, and legal links.

## Interactions
- Theme toggle (light/dark via CSS variables, persisted in `localStorage`).
- Feature tabs (ARIA tab/tabpanel, hidden toggling).
- AI suggestion chips (swap prompt + answer).
- Calendar day selection (updates agenda line; Dec 24 selected by default).
- Task checkboxes (toggle `data-done`, recompute count and progress width).
- Quick action buttons (update status line).
- Signup form (client-side email validation and confirmation text).
- Mobile menu open/close; hover lift + shadow on tiles; Lucide icons re-rendered after dynamic DOM changes.

## Verification
Environment: Chromium 159.0.8154.58 headless (`file://` path, `--virtual-time-budget=6000–8000`).

- `preview.png` — 1440×900 viewport screenshot (regenerated after final edits).
- `preview-390.png` — 390×844 viewport screenshot.
- Extra checks: full-page 1440×4300 / 390×7200 renders; scrolled 390 captures of bento, features, and CTA; dark-theme 1440×2500 capture.
- Automated iframe harness results (all PASS):
  - 73 Lucide SVGs rendered; 31 calendar day buttons; 9 bento tiles; chart canvas 401×112 at desktop.
  - Tabs switch panels and ARIA state; AI chip swaps prompt/answer; calendar day 17 updates agenda and selection; task toggles update count/bar (1/4 → 2/4 → 1/4); quick action updates status; theme switch sets `data-theme=dark`, body bg `rgb(9, 9, 11)` and tile bg `rgb(21, 21, 24)`, then restores light; signup shows "magic link is on its way to ada@example.com".
  - No horizontal overflow: fresh 390 load `scrollWidth 375 == clientWidth 375`; desktop 1440 `1425 == 1425`; no element extends past the 390 viewport.
  - Font: `document.fonts.status=loaded`, `Inter` check true, 1 @font-face; Chart.js 4.4.7 present; no page errors captured; no external resource URLs in the HTML.
- Load-time opacity animations were removed after the first screenshot showed them mid-flight with virtual time; entrance state is now static and fully readable, with hover/transform and view transitions kept.
- Not verified: real-device Safari/Firefox rendering, touch gestures, and Chart.js resize after a live window resize inside an iframe under virtual time (fresh loads at both widths are correct; `max-width:100%` is set on the canvas).

## Files
- `cases/bento/index.html` (self-contained page, ~58 KB)
- `cases/bento/preview.png` (1440×900)
- `cases/bento/preview-390.png` (390×844)
- `cases/bento/notes.md` (this file)
- `cases/bento/vendor/` (tailwind.min.js, lucide.min.js, chart.umd.js, inter-var.woff2)
