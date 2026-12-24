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
- `preview.png`, `preview-390.png` — acceptance screenshots.
- `vendor/` — tailwind.min.js, lucide.min.js, typed.umd.js, fonts/inter-latin-wght-normal.woff2, fonts/inter-latin-ext-wght-normal.woff2.
- `notes.md` — this file.
