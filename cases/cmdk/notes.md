# cmdk — Command Launcher（both themes，主主题深色）

虚构产品：**Keyway**，一个中性桌面上的「通用命令启动器 / 快速操作浮窗」。页面不是洁面 demo，而是
一个真实可用的启动器：搜索过滤、↑↓ 选择、Enter 执行、Esc 逐层返回、范围 chips、结果预览/详情区、
空状态、状态行与 toast 全部可操作。案名 / 库名 `cmdk` 只出现在本文件、entry JSON 与
`localStorage` 主题键 `atlas-theme:cmdk` 中；页面文案与注释不出现任何具体产品名。

- 主主题：**深色**（`preview.png` = `preview-dark.png`，1440×900）。
- 第二主题：浅色（`preview-light.png`）。主题由 `prefers-color-scheme` 解析，可手动切换并持久化。
- 移动端：390px 下为底部弹层式全屏启动器（`preview-390.png`，390×844）。

## 参考站点（2026-12-24 实际查看）

| 来源 | 可达性 / 验证方式 | 观察到的样式特征 | 复用了什么 |
| --- | --- | --- | --- |
| https://cmdk.paco.me/ （官方 demo） | 2026-12-24：该地址现返回 **307 → https://github.com/dip/cmdk**，官方 demo 页面已不再由该域名提供（不可达，不能直接作为依据）。改用 Wayback Machine 的 2024-05-20 快照 `https://web.archive.org/web/20240520225034id_/https://cmdk.paco.me/`，在 1440×900 下真实渲染并用 headless Chromium 截图：`refs/ref-cmdk-demo.png`（深色，展开命令菜单后）与 `refs/ref-cmdk-demo-light.png`（浅色）。 | `body` 深色 `#161616` / 浅色 `#FCFCFC`，背后有柔和的青紫/粉径向光晕；字体 Inter（`--apple-system` 兜底）；命令面板宽 **640px**、圆角 **12px**、内边距 `8px 0`，深色底 `rgb(28,28,28)`、浅色底 `rgb(252,252,252)` + `1px #E2E2E2` 描边，阴影 `0 16px 70px rgba(0,0,0,.2)`；输入 15px、`padding 8px 16px`；列表 `padding 0 8px 40px`；分组标题 12px、`#A0A0A0`（深）/ `#6F6F6F`（浅）、`padding 0 8px`；条目高 **40px**、圆角 **8px**、字号 14px、左右 8px；选中条目右侧展开一个带 12px 圆角与阴影的二级动作浮层（Open Application / Show in Finder…），每一项右侧有 keycap（⌘↩ 等）；底部条左侧为面包屑式状态（"Open Application"），右侧为 `Actions` 与 `⌘ K` 键帽。浅色为同一结构、同一阴影与圆角，只换底色/文字/描边。 | 搜索框 → 分组列表 → 右侧详情/动作区 → 底栏的层级；12–18px 级圆角与紧凑行高；条目右侧的快捷键 keycap / 路径元信息；分组小标题的 12px 弱化样式；深色用较亮文字 + 亮一档的选中底色、浅色用纯白面板 + 发丝描边；两层阴影（大扩散 + 细边线）。未复用任何品牌资产、logo、文案或演示数据（demo 里的 Linear / Figma / Slack 等一律不用）。 |
| https://github.com/pacocoursey/cmdk | 2026-12-24：**301 → https://github.com/dip/cmdk**（仓库已迁移，页面可正常打开）。截图 `refs/ref-github-readme.png`（浅色）与 `refs/ref-github-readme-dark.png`（深色），均为 `github.com/dip/cmdk/blob/main/README.md` 的 README 文件视图（首屏即 README 的 og 头图与正文）。 | README 自述 "Fast, composable, **unstyled** command menu for React"；完整 API：`Command` / `Command.Input` / `Command.List` / `Command.Empty` / `Command.Group` / `Command.Item` / `Command.Dialog`；过滤与排序内置（默认 `command-score` 模糊评分，`keywords` 参与匹配），键盘导航（↑↓、Home/End、Ctrl+N/J/P/K）内置；渲染 `[cmdk-*]` 属性、**不带任何样式**；ARIA 为 combobox / listbox / option 并维护 `aria-activedescendant`；items 用 `value` 唯一标识，`onSelect` 触发执行。 | 组件结构直接按 cmdk API 写：`Command` 根、`Command.Input`（受控搜索值）、`Command.List`、`Command.Group`（`value` 用于组排序）、`Command.Item`（`value` + `keywords` + `onSelect`）、`Command.Empty`；选中项由 `useCommandState` 读取 `value` 与 `filtered.count` 驱动详情面板；样式 100% 用本案 CSS 变量自绘（因为库本身无样式）。 |
| https://github.com/dip/cmdk （重定向终点） | 2026-12-24，HTTP 200；README 中 Install / Use / Parts and styling / Examples / FAQ 均与 npm 的 `cmdk@1.1.1` 对应。 | `cmdk` 的 `package.json` 只暴露 `dist/index.mjs` / `dist/index.js`，依赖 `@radix-ui/react-dialog`、`@radix-ui/react-compose-refs`、`@radix-ui/react-id`、`@radix-ui/react-primitive`（均 MIT）。 | 版本锁定 `cmdk@1.1.1`；未使用 `Command.Dialog`（Radix Dialog 仅随包打入、不参与渲染），避免弹窗 portal / 滚动锁与外层浮窗冲突。 |

两个主题各自的参考依据：深色对照 Wayback demo 深色快照 + GitHub README 深色截图；浅色对照
Wayback demo 浅色快照 + README 浅色截图。

## Vendored 库（离线、版本锁定）

| 库 / 资源 | 版本 | License | 上游 | 本地路径 |
| --- | --- | --- | --- | --- |
| cmdk | 1.1.1 | MIT | https://github.com/dip/cmdk （npm `cmdk@1.1.1`） | 打入 `vendor/keyway-ui.iife.js`；`vendor/LICENSE-cmdk.txt` |
| React / ReactDOM | 18.3.1 | MIT | https://github.com/facebook/react | 打入 `vendor/keyway-ui.iife.js`；`vendor/LICENSE-react.txt`、`vendor/LICENSE-react-dom.txt` |
| lucide-react | 0.468.0 | ISC | https://lucide.dev/ （https://github.com/lucide-icons/lucide） | 打入 `vendor/keyway-ui.iife.js`（仅具名导入的 45+ 个图标，esbuild tree-shake）；`vendor/LICENSE-lucide-react.txt` |
| Inter | 400 / 500 / 600 / 700（latin woff2，@fontsource/inter） | SIL OFL 1.1 | https://rsms.me/inter/ （Fontsource 构建） | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2`；`vendor/LICENSE-inter.txt` |
| esbuild（仅构建期，不随页面运行） | 0.24.2 | MIT | https://github.com/evanw/esbuild | 未放入 vendor |

Transitive：cmdk 依赖的四个 `@radix-ui/*` 包均为 MIT，随 cmdk 一并打进 IIFE（未单独列 license 文件，license 文本以各包 `package.json` 声明为准）。

### 打包说明（为什么是 IIFE）

`file://` 下浏览器会以 CORS 拦截裸 ESM（`import` 跨文件读取），所以用 esbuild 把 React + cmdk +
所需 Lucide 图标预构建为 **单个 IIFE**，在页面里以 `<script src="vendor/keyway-ui.iife.js">` 普通脚本加载，
暴露 `window.KeywayUI = { React, createRoot, Command, useCommandState, defaultFilter, icons }`；页面内联
脚本用 `React.createElement`（无 JSX、无运行时编译），页面运行时**零外部请求**。

构建步骤（在 `/tmp/cmdk-build/`，`npm install cmdk@1.1.1 react@18.3.1 react-dom@18.3.1 lucide-react@0.468.0 esbuild@0.24.2`）：

```js
// entry.js
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { Command, useCommandState, defaultFilter } from 'cmdk';
import { SunMoon, Copy, /* … 45 个具名图标 … */ } from 'lucide-react';
window.KeywayUI = { React, createRoot, Command, useCommandState, defaultFilter, icons: { /* … */ } };
```

```bash
NODE_ENV=production npx esbuild entry.js --bundle --format=iife --minify --target=es2020 \
  --define:process.env.NODE_ENV=\"production\" \
  --outfile=cases/cmdk/vendor/keyway-ui.iife.js
```

产物 `vendor/keyway-ui.iife.js` 232,124 bytes（minified，IIFE）。页面内对 cmdk 的调用只用
`Command` / `Command.Input` / `Command.List` / `Command.Group` / `Command.Item` / `Command.Empty`
与 `useCommandState`，不出现库名文案。字体离线：4 个 Inter woff2 共约 90 KB，`@font-face` 指向
`vendor/fonts/`，首屏实际加载 400/500/600（`document.fonts.check('12px Inter') === true`）。

## 页面结构（`index.html`，无构建步骤）

- **桌面背景**：固定层，`--wall*` 三个径向渐变光斑 + 72px 网格（mask 渐隐），中性灰/暖灰，不含任何
  OS 皮肤元素。左上 `Keyway / Quick Launcher` 品牌、右上可见的 `data-theme-toggle`（36×36，月/日图标，
  aria-label 动态）、左下 `Fictional workspace · all data is local demo content`。
- **启动器浮窗（`.palette` = cmdk `Command` 根）**：无边框标题栏；`border-radius 18px`、1px 发丝边
  （`--panel-border`，focus-within 时 `--panel-border-focus`）、两层装饰阴影（大扩散 + 细边 + 内高光）。
  - **头部**：44px 搜索行（Lucide `Search` + 16px 输入框 + 条件清除按钮）；下方 scope chips 行
    `All 21 / Quick actions 5 / Pages 6 / Recent files 5 / Settings 5`（aria-pressed，激活态为
    `--accent-soft` 底 + `--accent` 文字 + 描边）。
  - **主体**：`grid-template-columns: minmax(0,1fr) 300px`，高 `min(430px, 48vh)`。
    - 左：`Command.List`（分组 `Quick actions` / `Pages` / `Recent files` / `Settings`；组标题 10.5px
      大写 + 0.075em 字距，搜索时隐藏右侧数量；条目 46px 高、10px 圆角；图标 28px 中性色 tile、标题
      13.5px/500、副标题 11.5px，右侧为 keycap 组或路径/时间）。选中态 = `--row-selected` 底 +
      `--row-selected-border` 描边 + 图标 tile 换 `--tile-selected` / `--icon-selected`。
    - 右：**详情/预览面板**（`--panel-elevated` 底、左侧 divider）：44px 图标、kind 小标（ACTION /
      PAGE / FILE / SETTING）、标题、两行描述、Scope + Shortcut 或 Path (+ Updated) 的 `<dl>`、主按钮
      （`Run action` / `Open`，accent 底 + ↵ keycap）、底部操作提示。由 `useCommandState` 的 `value`
      与 `filtered.count` 驱动，选中项随 ↑↓ / 过滤实时更新；无结果时显示 "No result selected"。
    - **空状态**：`Command.Empty`，标题 `No matches for “<query>”`、副标题、三个可点击建议 chip
      （theme / roadmap / keyboard，点击即写入搜索并恢复输入焦点）。
  - **底栏**：左侧状态点 + 状态文案（`aria-live`）+ 专注计时 pill（激活时）；右侧 keycap 提示
    `↑↓ Navigate · ↵ Run · Esc Back · ⌘K Toggle`。移动端只保留 `Esc Back` 与 `⌘K Toggle`。
- **关闭态**：Esc 关闭浮窗后桌面中央出现 `⌘K / Open Keyway` 重开卡片（真实按钮）；`⌘K / Ctrl K`
  任意位置切换开关，重开后自动清空搜索、回到 All scope 并聚焦输入框。
- **toast**：底部居中 `role="status"`，2.8 秒自动消失；同时写入底栏状态行。焦点会话结束的提示
  在计时归零时触发。
- **移动端（≤640px）**：浮窗变固定定位的底部弹层（`inset: 12px 0 0 0`，顶部圆角 20px，抓取条
  36×4px，头部右留 52px 给主题按钮）；列表占满余下高度、条目 52px 高；隐藏详情面板、隐藏
  action 条目的快捷键组（`.item-keys`）、隐藏桌面品牌与页脚；scope chips 行内部横向滚动。

## 交互（全部用真实浏览器验证）

- **输入过滤**：受控 `Command.Input`；输入 `theme` → 21 项收窄到 4 项（Toggle appearance /
  brand-tokens.json / Appearance / Privacy），分组按得分重排；`roadmap` → 仅 `q4-roadmap.md`。
- **键盘**：cmdk 内置 ↑↓ / Home / End / Ctrl+J/K 导航（实测 ↓ 从 Toggle appearance → Toggle preview
  panel → Copy current path；End → Notifications；Home → Toggle appearance），高亮变化时详情面板同步；
  **Enter** 触发 cmdk 的 item select → 执行动作（实测在 "toggle appearance" 上按 Enter：主题
  light → dark、`localStorage` 写入 `dark`、toast/状态行 "Appearance switched to dark"）。
- **Esc 三层**：有搜索词 → 清空（状态行 "Search cleared"）；scope 非 All → 回到 All（"Showing every
  scope"）；否则关闭浮窗并显示重开卡片。
- **点击结果**（CDP 真实鼠标事件）：点 `q4-roadmap.md` → toast/状态行 "Opened q4-roadmap.md"，该文件
  移到 Recent files 顶部、副标题变 "Opened just now · 4.2 KB"；点击后输入框保持焦点，↑↓ 仍可用。
- **Quick actions**：Toggle appearance（真实换主题）；Toggle preview panel（真实加 `.no-detail`，详情
  面板 `display:none`，条目副标题变 "Preview panel is visible/hidden"）；Copy current path（真实写
  `navigator.clipboard`，失败回退 `execCommand`，toast "Copied ~/keyway/workspace to the clipboard"）；
  Start focus session（真实 25:00 倒计时：1 秒后 pill 显示 24:58，副标题同步，底栏 pill，运行中再点
  停止 → "Focus session stopped"，归零 → "Focus session complete · take a short break"）；New note
  （向 Recent files 顶部插入 `Untitled note`，chips 计数 Recent files 5 → 6、All 21 → 22，toast
  "Created Untitled note in Inbox"）。
- **分类切换**：点 `Pages` chip → 只保留 Pages 组（6 项）、`aria-pressed=true`、状态行 "Scope · Pages"、
  选中的首个可见项自动高亮并进入详情面板；再点 `All` 恢复。
- **空状态**：输入 `zzzzzz` → `.empty` 出现（标题/副标题/三个建议 chip），详情面板显示
  "No result selected"；点 `keyboard` 建议 → 输入变为 `keyboard`，列表只剩 `Keyboard shortcuts`。
  （注：cmdk 是模糊匹配，`qqqq` 会命中 `q4-roadmap.md`，所以空状态测试用 `zzzzzz`。）
- **窗口开关**：Esc 关闭（`.palette` 卸载、`.reopen` 出现）；`Ctrl+K` 打开并聚焦输入；再按 `Ctrl+K`
  关闭；点重开卡片打开并聚焦输入。
- **主题按钮**：点击翻转 `data-theme`、写入 `atlas-theme:cmdk`、更新 `aria-label`
  （Switch to dark/light theme）与 `meta[name="theme-color"]`；`meta` 首屏由 head 内联脚本同步设置。

## 主题（both）

- **契约**：`<html data-theme="light|dark">` 为唯一真源；`<head>` 内联脚本首屏前解析
  `localStorage["atlas-theme:cmdk"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`；
  `html[data-theme="dark"]` 选暗色值（没有裸 `prefers-color-scheme` 媒体查询）；可见
  `[data-theme-toggle]` 按钮位于页面右上角（z-index 7，浮窗之上），带动态 `aria-label`；
  `color-scheme` 随主题切换。
- **一套变量两块取值**：`--wall*`, `--panel`, `--panel-border`, `--panel-elevated`, `--text`,
  `--text-soft`, `--muted`, `--faint`, `--border`, `--border-strong`, `--divider`, `--row-hover`,
  `--row-selected`, `--row-selected-border`, `--tile`, `--tile-selected`, `--icon`, `--icon-selected`,
  `--accent`, `--accent-hover`, `--accent-soft`, `--accent-border`, `--accent-contrast`, `--focus`,
  `--kbd-bg`, `--kbd-border`, `--kbd-text`, `--chrome-bg`, `--chrome-border`, `--chrome-text`,
  `--scroll-thumb`, `--toast-bg`, `--toast-text`, `--toast-border`, `--shadow-panel`, `--shadow-reopen`,
  `--shadow-toast`, `--status-idle`, `--status-ok` 等；组件规则只读变量，无硬编码 hex。
- **深色调色板**（取自 demo 的 `rgb(28,28,28)` 面板 + `#161616` 背景家族，并稍稍调亮/降温以保持可读）：
  wallpaper `#0C0D10`（光斑 `#1B1F27` / `#12151A` / `#221F1B`）、面板 `#1C1D20`、详情 `#16171A`、
  文字 `#EDEEF0`、次文字 `#C6C9CE`、muted `#9DA1A9`、faint `#6E727A`、描边 `rgba(255,255,255,.09)`、
  选中行 `rgba(255,255,255,.075)`、keycap `rgba(255,255,255,.07)`、accent `#8E97FF`（soft 14%）、
  toast 反白 `#F2F3F5` 底。
- **浅色调色板**：wallpaper `#E8E9EC`（光斑白 / `#D8DCE4` / `#EEE8E1`）、面板 `#FCFCFD`、详情
  `#F4F5F7`、文字 `#17181B`、muted `#6C7078`、faint `#9A9EA6`、描边 `#E2E3E7`、选中行 `#EFEFF3`、
  accent `#4C56C8`（soft 10%）、toast 深色 `#1D1F24` 底。
- **哪些角色翻转**：背景/桌面、面板与详情底色、文字与弱化文字、描边与分隔线、选中/悬停填充、
  keycap、阴影强度（深色用更大更黑的扩散）、toast 明暗反转、accent 明度（浅色用更深的紫蓝、深色用
  更亮的 periwinkle）；**不变**的是结构、间距、圆角、层级与 accent 的角色（仅激活 chip / 主按钮 /
  焦点环 / 计时 pill）。
- **对比/可读性**：深色正文 `#EDEEF0` 在 `#1C1D20` 上约 13:1，muted `#9DA1A9` 约 5.6:1，accent
  `#8E97FF` 在 `#1C1D20` 上约 6.5:1；浅色正文 `#17181B` 在 `#FCFCFD` 上约 16:1，muted `#6C7078`
  约 4.8:1，accent `#4C56C8` 约 5.6:1。深色 accent 按钮上文字用 `#101127`，浅色用 `#FFFFFF`。
- **截图**：`preview.png` / `preview-dark.png`（1440×900 深色主主题）、`preview-light.png`
  （1440×900 浅色）、`preview-390.png`（390×844 深色移动端）；`refs/state-filter.png`（深色，搜索
  `theme`）、`refs/state-scope-pages.png`（深色，Pages scope + 打开 Inbox + toast）、
  `refs/state-empty.png`（深色，空状态）、`refs/state-light-filter.png`（浅色，搜索 `focus`）、
  `refs/state-closed.png`（深色，Esc 关闭后的重开卡片）、`refs/state-mobile-filter.png`（390×844 深色，
  搜索 `note`）。参考截图为 `refs/ref-cmdk-demo.png`、`refs/ref-cmdk-demo-light.png`、
  `refs/ref-github-readme.png`、`refs/ref-github-readme-dark.png`。

## 响应式

| 宽度 | 布局 | `documentElement.scrollWidth / clientWidth` |
| --- | --- | --- |
| 1440×900 | 浮窗 900×589，左右双栏（列表 598 + 详情 300），面板居中 top 168 | 1440 / 1440 |
| 1280×900 | 同上，浮窗 900×589 居中（left 190） | 1280 / 1280 |
| 1024×900 | 浮窗 900×579，详情面板隐藏（`display:none`），列表占满 | 1024 / 1024 |
| 768×900 | 浮窗 672×579（`calc(100vw - 96px)`），详情隐藏 | 768 / 768 |
| 390×844 | 固定底部弹层 390×832（`inset: 12px 0 0 0`）、顶部圆角 20px、grabber 显示、item 52px、详情隐藏、`.item-keys` 隐藏 | 390 / 390 |
| 360×844（额外抽查） | 同 390 弹层 | 360 / 360 |

390/360 下 scope chips 行内部横向滚动（scrollWidth 453 > clientWidth 326/296），不产生页面横向溢出；
其余宽度 `chips-row`、`palette-foot`、`palette-head`、`result-list` 均无内部溢出，21 条 `.item-text`
在 5 档宽度下均无截断溢出。

## 验收（2026-12-24，真实 CDP 结果）

环境：Chromium 159 headless（`--headless=new --no-sandbox --disable-gpu --hide-scrollbars`），
`file:///home/nite/dev/ui-style-atlas/cases/cmdk/index.html`，CDP `remote-debugging-port=9349`，
profile `/tmp/cdp-cmdk`，精确视口 `Emulation.setDeviceMetricsOverride`，主题偏好
`Emulation.setEmulatedMedia`。

- **控制台/网络**：`Runtime.exceptionThrown` / `console.error` / `Log.entryAdded(error)` /
  `Network.loadingFailed` 均为 0；首屏与交互全过程只请求本地文件 `index.html`、
  `vendor/keyway-ui.iife.js`、`vendor/fonts/inter-latin-{400,500,600}-normal.woff2`，无任何 `http(s)` 请求。
- **首屏（1440×900，深色）**：title `Keyway — Quick Launcher`；浮窗 900×589、top 168、
  `border-radius 18px`、`background rgb(28,29,32)`、font-family 首项 `Inter`；输入 16px、自动聚焦；
  条目 `height 46px`、`radius 10px`、标题 13.5px；21 项（5/6/5/5）；详情面板 300px；`All 21` chip 激活；
  主题按钮可见、`aria-label "Switch to light theme"`；`document.fonts.check('12px Inter') === true`。
- **首屏（1440×900，浅色）**：`data-theme=light`、浮窗底 `rgb(252,252,253)`、body 底 `rgb(232,233,236)`。
- **主题**：空 localStorage + `prefers-color-scheme: light` → `light`；空 localStorage + dark →
  `dark`；点击 `[data-theme-toggle]` → `dark`、localStorage `atlas-theme:cmdk = dark`、按钮 label 与
  meta theme-color 同步；reload 后仍为 `dark`；再次切换回 `light` 并持久化；两种 scheme 下
  body 背景不同（`rgb(232,233,236)` vs `rgb(12,13,16)`）。
- **焦点/键盘**：输入框初始聚焦；ArrowDown ×2 → Toggle preview panel → Copy current path；ArrowUp →
  回退；End → Notifications；Home → Toggle appearance；真实鼠标点击条目后输入框仍聚焦（mousedown
  取消默认）且方向键继续生效。
- **Esc 行为**：搜索词存在时清空（21 项恢复），第二次回 All scope，第三次关闭（`.palette` 卸载，
  `.reopen` 出现）；`Ctrl+K` 重开并聚焦，再按关闭，点重开卡片打开并聚焦。
- **状态截图**：`preview.png`/`preview-dark.png` 1440×900、`preview-light.png` 1440×900、
  `preview-390.png` 390×844，均通过 CDP `Page.captureScreenshot` 生成；`refs/state-*.png` 6 张
  （见上），`refs/ref-*.png` 4 张。
- **文件**：`cases/cmdk/index.html`、`notes.md`、`preview.png`、`preview-light.png`、
  `preview-dark.png`、`preview-390.png`、`vendor/`（IIFE + fonts + 5 个 LICENSE）、`refs/`（4 张参考 +
  6 张状态）。

## 未验证 / 降级项

- **官方 demo 原始域名已失效**：`https://cmdk.paco.me/` 现在 307 跳转 GitHub，无法在线看到 demo；
  参考截图来自 Wayback Machine 2024-05-20 的真实快照（`id_` 模式，样式与字体正常加载），已在上表
  如实标注。`github.com/pacocoursey/cmdk` 301 到 `github.com/dip/cmdk`，当前 README 即最新文档。
- **Clipboard 写入**：在本次 headless Chromium 的 `file://` 场景下 `navigator.clipboard.writeText`
  成功（toast 显示成功）；若权限被拒会回退 `document.execCommand('copy')`，两条路径都写了 toast，
  但仅限于真实点击后验证过成功分支。
- **系统级快捷键**：`⌘K / Ctrl K` 在页面 `keydown` 中拦截；浏览器保留的快捷键组合（如 macOS 的
  Cmd+K 被浏览器抢走）无法保证在所有真实浏览器中生效，页面同时提供可见的重开卡片按钮。
- **分享/打开文件**：Pages / Settings / 文件条目的「打开」只更新状态行与 toast（模拟打开），不是真实
  路由跳转——这是启动器案例的演示内容。
- **性能**：未在低端移动设备或慢网络下测帧率；IIFE 232 KB（min）与 4 个 woff2 均为本地文件。

## 可调分栏（2026-12-25）

桌面分栏可调：命令面板的详情栏宽度（`--detail-w`，220px–60%，结果列表保留 ≥260px）；结果列表与详情栏的分隔条在 `no-detail` 与 ≤1024px 时隐藏。持久化键 `atlas-split:cmdk`。
