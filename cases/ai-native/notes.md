# ai-native — Aster, an AI research workspace

A single static product page that demonstrates the **AI-Native UI** style (chat-first, minimal chrome, one indigo accent, soft composer glow). No build step; open `index.html` directly via `file://`.

## References inspected

| Source | How checked | What was kept |
|---|---|---|
| ChatGPT — https://chatgpt.com/ | `curl` HTML (200) + design tokens parsed from markup; headless screenshot hit a Cloudflare challenge | Canvas `#ffffff`, text `#0d0d0d`, secondary surface `#f3f3f3`, controls/pressed `#ededed`, hairline borders `rgb(0 0 0 / 15%)`; collapsible history sidebar + centred thread + bottom composer, minimal top chrome |
| DeepSeek — https://chat.deepseek.com/ | headless Chromium screenshot of the login view | White canvas, 22px pill inputs, 1px `#E5E6EB` hairlines, single indigo-blue accent (`#4D6BFE`), very generous whitespace |
| Vercel AI Elements — https://elements.ai-sdk.dev/ | `curl` + headless screenshot | "Component library to build AI-native applications faster": light neutral surface, 1px borders, indigo CTA pill, chat-first composition |
| Vercel AI SDK — https://ai-sdk.dev/ | headless screenshot | Inline chat demo: rounded user bubble vs bordered white assistant bubble, pill controls |
| Cursor — https://cursor.com/ | `curl` HTML (200) | Used as contrast only (warm-neutral dark marketing), not as the chat language |

Evidence screenshots: `refs/ref-ai-sdk.png`, `refs/ref-ai-elements.png` (1440×900 captures, 2026-12-24).

Notes: Claude (https://claude.ai/) and Perplexity (https://www.perplexity.ai/) returned HTTP 403 / Cloudflare challenges from this host, so they were not used as primary evidence. No brand logo, name, or copy was reused; the product ("Aster") and all conversation content are fictional.

## Style mapping

- Tokens from the style record: background `#FFFFFF`, surface `#F6F6F7`, text `#18181B`, muted `#71717A`, accent `#6366F1`, border `1px #ECECEF`, radius `16px` (bubbles 18px, composer 24–28px), font **Inter**.
- Visual centre of gravity on the conversation: 768px max message column, assistant prose as the main content, 272px muted sidebar with light borders only.
- Indigo appears only in: user bubble, assistant avatar tile, send button, active-thread dot, focus rings, links/accents inside answers, and the soft composer glow (`0 12px 40px -14px rgba(99,102,241,.28)`).

## Libraries used (all local, offline-friendly)

| Library | Version | Local path | Source |
|---|---|---|---|
| Tailwind CSS Play CDN | 3.4.17 | `vendor/tailwind.min.js` | `https://cdn.tailwindcss.com/3.4.17` |
| Lucide icons | 0.468.0 (UMD) | `vendor/lucide.min.js` | `https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js` |
| Typed.js | 2.1.0 (UMD) | `vendor/typed.umd.js` | `https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.js` |
| Inter variable (latin / latin-ext woff2) | 5.1.1 | `vendor/fonts/inter-*.woff2` | `https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.1.1/files/` |

All icons come from Lucide (`data-lucide` + `lucide.createIcons()`); the only hand-authored graphic is the tiny letter-mark favicon. Typed.js drives the character-by-character streaming effect.

## Page structure

- **Sidebar** (272px, fixed; off-canvas drawer + blurred overlay under 1024px): gradient tile + "Aster", New thread (`⌘K`), thread search, threads grouped Today / Yesterday / Previous 7 days with active white card + indigo dot, user card (Nina Alvarez, Pro workspace).
- **Topbar**: sidebar toggle, current thread title, model selector dropdown (Aster Pro / Flash / Reason with descriptions + check), share, avatar.
- **Thread column** (max 768px, scrollable): right-aligned indigo user bubbles; assistant rows with gradient sparkles avatar, model badge + time, rich prose (paragraphs, numbered steps, bullets, blockquote, subject-line card, dark code block with copy, source chips), action row (copy, regenerate, thumbs up/down, share), follow-up chips.
- **Empty state**: "Good afternoon, Nina" hero, four suggestion chips (launch email, interview summary, vector DB, TS debug).
- **Composer** anchored at the bottom: auto-growing textarea, attach, Search toggle, model chip, dictation, send button (turns into stop square while streaming), soft indigo glow, disclaimer line.
- Six seeded threads with distinct canned answers; any free-text message gets a generated first-pass reply.

## Interactions (verified)

1. Send a message (Enter or button) → user bubble → typing dots → Typed.js streams the answer character by character → swaps to rich HTML with follow-ups; suggest/follow-up chips send too.
2. Switch threads in the sidebar; New thread shows the greeting hero; search filters threads live.
3. Model dropdown switches Pro/Flash/Reason, updating topbar label, composer chip and the badge of subsequent answers.
4. Copy answer, copy code block, copy subject line, share link → clipboard (with fallback) + toast + check-icon flash; thumbs up/down toggles state.
5. Regenerate re-streams the last answer.
6. Sidebar collapses on desktop (content re-centres) and becomes a drawer on mobile; `Esc` closes the drawer/menu.
7. Attach opens a file picker (toast confirms the chosen file); `⌘/Ctrl+K` starts a new thread.

## Acceptance results (headless Chromium 159, `file://`)

- `preview.png` — 1440×900, `--virtual-time-budget=6000`; `preview-390.png` — 390×844; both opened and visually reviewed: neutral palette, indigo accent, message column, composer and chips read correctly against the references.
- CDP test run (real clicks / input events, no console noise):
  - `Runtime.exceptionThrown`: 0, `Runtime.consoleAPICalled` errors: 0, `Network.loadingFailed`: 0, log warnings: 0.
  - Inter loaded (`document.fonts.check('16px Inter') === true`), Tailwind applied (sidebar computed 272px), Lucide SVGs rendered, `Typed` is a function.
  - Streaming: typing/stream states observed with visible cursor, completion re-renders rich answer + 3 follow-up chips; free-text send produced a second assistant answer.
  - Model dropdown: 3 options; switching to Aster Flash updated topbar label, composer chip, and closed the menu.
  - Copy answer → toast "Answer copied"; copy code → "Copied to clipboard"; thumbs → "Thanks — noted." + active style; regenerate re-streamed and re-finished.
  - Thread search "churn" → 1 result; clearing restored all 7 threads (6 seed + 1 created in test).
  - Desktop collapse: `main` margin-left 272px → 0, sidebar `left` → −272px; expand restored.
  - 390px viewport: `document.scrollWidth === 390 === innerWidth` at load, in empty state, and after a completed answer; drawer opens at x=0 (272px wide) with overlay opacity 1 and closes on overlay click.

## Files

- `index.html` — full page (markup, Tailwind config, custom CSS, JS).
- `preview.png` — 1440×900 light (primary theme, the atlas card thumbnail); `preview-light.png`, `preview-dark.png` — the same first screen in each theme; `preview-390.png` — 390×844 light mobile first screen; `refs/state-light.png`, `refs/state-dark.png` — 1440×900 captures of both theme states.
- `vendor/` — tailwind.min.js, lucide.min.js, typed.umd.js, fonts/inter-latin-wght-normal.woff2, fonts/inter-latin-ext-wght-normal.woff2.
- `notes.md` — this file.

## Both themes (light + dark)

- `html[data-theme="light|dark"]` is the single source of truth; the dark palette is one `html[data-theme="dark"]` token block, not a bare `prefers-color-scheme` query. An inline script in `<head>` sets the attribute before first paint from `localStorage['atlas-theme:ai-native']`, else `matchMedia('(prefers-color-scheme: dark)')`.
- One visible toggle button carries `data-theme-toggle` with an accessible label ("Switch to dark theme" / "Switch to light theme") and a lucide `moon`/`sun` icon, in the topbar between Share and the account avatar. It flips `data-theme`, persists `atlas-theme:ai-native`, and swaps its icon. It stays visible at 390px.
- Both themes share one structure and one role-based token set. The Tailwind config now points `ink`, `muted`, `line`, `surface` and `accent` at CSS variables; the custom CSS uses `--bg`, `--surface`, `--card`, `--hover`, `--line`, `--ink`, `--ink-2`, `--muted`, `--muted-2`, `--faint`, `--accent`, `--accent-solid`, `--accent-soft`, `--accent-border`, `--accent-strong`, the tile/avatar gradients, scrollbar tones and code-block tones. A short dark block remaps the literal Tailwind utilities still used in markup (`bg-white`, `bg-white/60`, `bg-white/85`, `hover:bg-white`, the `#A1A1AA`/`#52525B`/`#71717A` text classes, `border-indigo-200`, `bg-accent`). The code block, user bubble and tile gradient keep their dark-forced look in both themes; the toast and skip link use `var(--bg)` so their text stays legible after the ink/white flip.
- Dark palette derivation — checked against **ChatGPT** (`https://chatgpt.com/`, fetched 2026-12-24 with a desktop UA, 200, ~930 KB): its served dark-theme tokens include `--app-color-background-card:#212121`, `--app-color-background-elevated-secondary:#303030`, `--color-background-primary-solid-hover:#2f2f2f`, `--app-color-text-secondary:#cdcdcd`, `--color-border-button-outline:rgb(255 255 255 / 15%)`. Applied here: canvas `#212121` (ChatGPT dark card/background), sidebar `#171717`, raised cards/chips/composer `#2F2F2F`, hairline `#3D3D3D` (≈15% white over `#212121`), ink `#ECECEC` (lightened from `#cdcdcd` for prose), secondary/muted `#B4B4B4`, faint `#8E8E8E`. The indigo accent stays the single accent but is lightened for dark text/icons (`#818CF8`, strong `#A5B4FC`, soft `#242246`, border `#4F46E5`), while filled surfaces (user bubble, send button, tile) use a deeper `#5B60E8` so white text still passes. The neutral chat-canvas convention matches DeepSeek and Vercel AI Elements shape; Claude/Perplexity remain unreachable from this host (403/Cloudflare) as noted above.
- Light remains the primary/default theme and is visually unchanged apart from the new toggle button.

## Verification (shared tools, 2026-12-24)

`node /tmp/atlas-tools/verify.mjs ai-native` → `ok` : no horizontal overflow at 1440/1280/1024/768/390/360, zero console errors at every width, `prefers-color-scheme` selects the matching theme, the toggle flips it and the choice survives a reload, the four screenshots exist. `shot.mjs` reported `errors: none` for both schemes.

## 可调分栏（2026-12-25）

桌面分栏可调：会话侧边栏宽度（`--sidebar-w`，200px–35%，主区左外边距随变量同步）；侧栏收起或 <1024px 隐藏。持久化键 `atlas-split:ai-native`。
