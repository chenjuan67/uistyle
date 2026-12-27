# Working on UI Style Atlas

Static reference atlas of 39 UI styles (4 families), each with a live, interactive case page and an
English Agent prompt. Served at <https://ui.nite07.com/>. No build step: pages must render straight
from `file://`.

This file records the rules that are not obvious from the files. It extends `~/.dsh/AGENTS.md`; inside
this repo it wins on conflict.

## Layout

- `index.html` — single self-contained page. The style data lives in the embedded JSON of
  `<script id="style-data" type="application/json">`: `id`, `name`, `en`, `group`, `mode`, `desc`,
  `traits`, `tokens`, `refs`, `prompt`, optional `fw` and `caution`. Cards, filters, search and the
  Prompt modal all render from it. `fw` names the frontend framework a case's component library is
  bound to (currently only `React`: antd, chakra, mantine, heroui, radix-themes, cmdk,
  liquid-glass, ios); the card shows a "强绑定 <fw>" pill and the modal explains it. Set it only when the
  library itself cannot run outside that framework — a page merely built with a framework-neutral
  library (Shoelace in `shoelace`) is not framework-bound.
- `cases/<id>/index.html` — the interactive case site. `notes.md` — reference sites actually viewed,
  observed style traits, libraries with versions and local paths, page structure, acceptance results.
  `preview.png` — 1440×900 first screen in the case's primary theme (the one the atlas card shows);
  `preview-light.png` and `preview-dark.png` — the same screen in each theme (both-theme cases);
  `preview-390.png` — 390px mobile first screen; `refs/` — reference-site and state (`state-*.png`)
  screenshots; `vendor/` — locally vendored third-party code so the page runs offline. These
  screenshot names are fixed; do not invent variants.
- `README.md` — catalog tables (quick reference + "actual reference sites and libraries"). Keep in sync
  when a style is added, renamed or re-sourced.

## Cases

- A case exists to show the style in real use. Swatch mock-ups and static screenshots are not a case.
- Never invent a style from memory; every case is built from real, inspected sources — see
  "References and evidence".
- Pages are interactive and responsive. No horizontal overflow at any width from 1440 down to 390.
- After any visual change, regenerate the affected screenshots (`preview.png`, `preview-390.png`,
  `refs/state-*.png`) so the atlas shows the current page.
- Vendor web-component libraries (`@fluentui/web-components` and similar) inject their own adopted
  stylesheet token defaults on `:root`, overriding author `:root` declarations. Declare token overrides
  on a narrower scope (`body`) with only the tokens that must change, then check computed values in the
  browser instead of trusting the source order.

## Libraries and code

- Prefer mature, maintained external libraries over hand-written implementations; do not reinvent
  what an established package already does. Only implement it in-house when no candidate fits, and
  say why in `notes.md`.
- Keep the code as simple as possible. A maintained package is preferred even at the cost of extra
  dependencies; do not grow custom code just to avoid one.
- Check maintenance activity, release recency, license and dependency weight before adopting. The
  order remains: standard library or platform built-in, then a maintained package, then own code.

## Resizable split panes

- Every desktop app-shell split (sidebar, detail pane, bottom panel) has a draggable separator:
  `role="separator"` with `aria-orientation`, `aria-label`, `aria-valuenow/min/max` and `tabindex="0"`
  on an `.atlas-splitter[data-split]` element. Panes are sized through a CSS custom property named in
  `data-var`; the separator sets that property, never a hard-coded pixel layout.
- Interaction is identical in every case: pointer drag moves the boundary, Arrow keys move it 16px
  (Shift 64px), double-click resets to the CSS default, and each boundary clamps between its minimum
  and a fraction of the container while reserving space for the other side. The separator is hidden at
  the case's narrow layout breakpoint, where panes become drawers or stack vertically; collapse toggles
  hide their separator and keep the last width when the pane reopens.
- Sizes persist in `localStorage` under `atlas-split:<case-id>` as a JSON object keyed by
  `data-split` (mirrors `atlas-theme:<case-id>`). The shared inline helper (inlined in each page, no
  external request) restores stored sizes only while the case's desktop media query matches and clears
  the inline size below it so the mobile layout keeps its own widths.
- Frameworks rendered from a bundle (Mantine AppShell, antd Sider, the Radix Themes window, the Chakra
  app) keep the vendor bundle untouched: the separator either lives in the page's own React template or
  overrides the component's CSS variable from page-level CSS. Add the separator to the notes.md page
  structure when a case gains one.

## References and evidence

- Every case is grounded in real, reachable sources: sites that genuinely use the style, plus the
  official docs of the libraries. Open them (fetch the page/CSS, take a headless Chromium screenshot)
  before writing the case page. A case without an inspected reference is not finished.
- Save at least one reference screenshot per case under `cases/<id>/refs/`, named after the source
  (`ref-<source>.png`, or `<source>.png`; add a `-dark` suffix when the second theme was taken from a
  real dark mode). The directory is always `refs/` — no `_ref/`, `shots/` or throwaway directories.
- `notes.md` records for each reference: URL, date checked, what was actually observed there
  (tokens, type scale, radii, spacing, layout, motion, dark mode) and which of it was reused. A site
  that refuses access (403, Cloudflare gate) is recorded as unreachable; it cannot be the basis of
  the design — pick a reachable source instead.
- The case page is a fictional product: invent its name, copy and data. Never reuse a reference's
  brand assets, logos, copy or imagery; a data-URI favicon mark is the only exception.
- Use real libraries. When a style has an established component or style library, use it rather than
  hand-rolling the look; when only utilities exist, say so in the notes. Vendored files live in
  `cases/<id>/vendor/` with the version pinned and recorded in `notes.md`, licenses kept alongside,
  and the page makes no network request at runtime.
- The atlas card thumbnail is the real case screenshot (`preview.png`), never a swatch or mock-up.

## Responsive layouts and themes

Every case is designed for both desktop and mobile; mobile is a layout of its own, not the desktop
page squeezed into 390px. A case needs one wide screen and one narrow screen composition, with
navigation, dense tables, panels and controls adapted rather than merely shrunk. Desktop screenshots
stay at 1440×900; mobile is checked at 390px.

Every case ships a light theme and a dark theme, unless the style itself only exists in one polarity
(dark developer tool, terminal / TUI, cyberpunk HUD are dark by definition; e-ink / paper is light by
definition). Anything else — grouped panels, glass, bento, dashboards, marketing pages, skeuomorphic
controls — gets both.

- The style's `mode` field records `light`, `dark` or `both`; dashboard cards show the badge from it.
  A style that gains the missing theme moves to `both`.
- Both themes share one component structure and one token set (CSS variables per role). Define the
  light and dark values as two blocks of the same variables; never duplicate rules or hard-code a hex
  in a component.
- Theme contract, identical in every both-theme case:
  - `<html data-theme="light|dark">` is the single source of truth; CSS selects the dark palette with
    `html[data-theme="dark"]`, not with a bare `prefers-color-scheme` media query.
  - An inline script in `<head>` resolves the theme before first paint: stored value first, else
    `matchMedia('(prefers-color-scheme: dark)')`.
  - The choice is stored in `localStorage` under `atlas-theme:<case-id>`.
  - One visible toggle button carries `data-theme-toggle` with an accessible label and flips the
    theme; it lives in the page chrome (header or sidebar), never hidden.
  - Both themes stay readable and keep the style's identifying traits.
- `notes.md` lists which reference sites each theme was checked against; `preview-light.png` and
  `preview-dark.png` record both theme states, and extra interaction states go in `refs/state-*.png`.

## Agent prompts

A prompt is a brief for producing a look from scratch, not a stylesheet to paste. It carries three
parts, in this order:

1. **Effect mechanism** — what produces the look (layering, blur, hairline borders, tonal roles,
   typographic hierarchy) and the structural traits that identify the style. Keep these: e.g.
   neubrutalism's zero radius plus hard unblurred shadow, terminal's monospace plus square corners,
   glassmorphism's blurred translucent surfaces.
2. **`Reference stack:`** — the combination of libraries and techniques that yields the effect in the
   case, so the reader learns how the parts compose. Name real components/style libraries when the
   style has them (Fluent UI Web Components, Material Web, Framework7, Carbon, antd, NES.css, 98.css,
   xterm.js, softui-css, augmented-ui, …); when only base utilities plus a hand-written layer exist
   (Tailwind, Lucide, Inter, GSAP, Chart.js, vanilla-tilt), still name them. The stack is a reference
   combination, not a hard dependency — the reader may use equivalent technology. State plainly when
   no package was used, e.g. `hand-built shadcn/ui-style primitives (no shadcn/ui package)`; never
   imply a library the case does not use.
3. **`Suggested palette:`** — colours are suggestions. Give starting values, then say they may be
   adjusted to the content while keeping hierarchy, contrast and restraint.

Rules:

- Do not pin the design. No mandatory hex values, radii, shadow sizes, pixel spacings or exact fonts.
  The `tokens` field stays in the card as a reference snapshot; the prompt does not restate it.
- Colours live only in `Suggested palette`, phrased as adjustable ("about `#F5F5F7`", "`#007AFF`-like
  accent — tune values … while keeping the quiet, low-contrast feel"), never as required values.
- Every external resource a prompt names — component library, icon set, font, CSS or JS library —
  carries its official or download link inline in the same sentence. Links must match what the case
  actually vendored. npm-only packages link to the GitHub package directory (npmjs blocks `curl`);
  fonts link to the Google Fonts specimen, Fontsource, or the foundry page. Check each URL returns
  HTTP 200 over the network before hand-back.
- A both-theme style's prompt says so: the page should ship light and dark themes that follow
  `prefers-color-scheme` with a manual toggle, and says which roles flip (surface tints, borders, text
  contrast) while the effect mechanism stays the same. A single-polarity style says why it keeps one.
- Prompt text is English. Page UI copy, README and notes are Chinese.

## Validating a prompt

- Test a prompt by handing it alone to a fresh subagent working in an isolated empty directory; it
  must not be able to read this repo, the cases, the tokens or the other prompts. Build a page purely
  from the prompt, screenshot it, and compare with `cases/<id>/preview.png`.
- Verify isolation from the subagent's transcript (its tool calls), not from its self-report: it must
  have made no `read`/`grep`/`glob` call and no shell command touching this repo. If it only inherited
  a cwd it could read, rerun in an empty directory or container.
- Drift in spacing, density, or emphasis is acceptable and expected. If a specific sentence caused
  unwanted use (e.g. accent blue spread onto meters and switches), tighten that sentence only.

## Recommending prompts in the product

Prompts work best paired with the case files. Keep this stated in all three places: the Prompt modal
(under the prompt box, with the style's real paths, e.g. `cases/macos-light/index.html` and
`cases/macos-light/notes.md`), the page footer usage line, and the README usage note — recommend
handing the Agent the matching `index.html` and `notes.md` alongside the prompt. Do not fold the
prompt back into a long spec: it stays short because the case files carry the detail.

## Checks before hand-back

- `index.html` JSON parses and every entry has `prompt`, `tokens`, `refs`, and all 39 cards render in
  headless Chromium without console errors.
- Any new or edited prompt contains both `Suggested palette` and `Reference stack`, names every
  library with a link, and every link returns 200.
- Changed pages render without horizontal overflow at 1440/1280/1024/768/390 widths and the preview
  screenshots are regenerated.
- A case that should support both themes renders correctly in light and dark, and the theme toggle
  survives a reload.
- README tables and `cases/<id>/notes.md` match the case files.

## Delivery

- Commit, push and deploy only when asked. Commit messages are English and keep linear history
  (rebase, no merge commits). Remote: `mygit:nite/ui-style-atlas.git`, branch `main`.
- Deployment is passive: Caddy serves this working tree read-only as `/www/ui-style-atlas` for
  `ui.nite07.com`, so committing to `main` publishes the site. After publishing, also mirror the
  working tree to `/home/nite/wwwroot/ui-style-atlas` excluding `.git` and compare files.
- Cloudflare caches images at the edge (`max-age=14400`), so after replacing `preview.png` or case
  screenshots, purge those URLs through the Cloudflare API and verify the live pages and files.
