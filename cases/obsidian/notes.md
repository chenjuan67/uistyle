# obsidian — Obsidian 风格桌面笔记（虚构产品 "Tessera"）

一个虚构的本地优先笔记应用 "Tessera"，库名 "Meridian"，12 条虚构笔记、4 个文件夹。页面复刻
Electron 笔记应用 Obsidian 的桌面界面风格：最左 ribbon 图标栏、文件树侧栏、标签页栏、源码 / 阅读
分栏、右侧大纲与反链面板、底部状态栏、快速切换弹窗。产品名、文案、笔记内容全部原创，不使用参考站
的任何品牌图、logo 或文案（favicon 是内联 data URI 的几何标记）。

主主题是深色（`preview.png` = `preview-dark.png`），同时提供浅色（`preview-light.png`）。
两套配色写在同一组 CSS 变量的两个块（`:root` 与 `html[data-theme="dark"]`），组件规则只引用变量。

## 参考核对（实际打开过）

全部在 2026-12-24 用本机 Chromium 159 打开、截图并读取计算样式。

| 来源 | 日期 | 截图 | 实际观察 / 复用了什么 |
| --- | --- | --- | --- |
| https://obsidian.md/ | 2026-12-24 | `refs/ref-obsidian.png`（1440×900 深色首页） | 深色首页，hero 中嵌的是用真实 DOM 搭出的桌面应用窗口（`.app-window`）。窗口 `#1e1e1e`、1px 边框 `#363636`、文字 `#dadada`；标题 / 标签栏 38px、底色 `#262626`，13px 标签文字，激活标签与编辑区同底、顶部 6px 圆角；文件树 13px、`#b3b3b3`，行内边距 3px 8px、圆角 4px，hover 与选中是 `rgba(255,255,255,.067)`；工具图标 24×21、透明度 .6；状态栏 11px `#666`、padding 4px 12px、上边 1px `#363636`；编辑区 14px / 行高 1.4，H1 28px/700、H2 20px/600；标签胶囊 `#a78bfa` on `hsla(258,88%,66%,.15)`、padding 2px 8px、全圆角；引用左侧 3px `hsl(258,88%,66%)`；勾选框 12px、圆角 2px、边框 `#666`；选区 `hsla(258,90%,66%,.4)`。 |
| https://obsidian.md/ 的 hero 应用窗口元素 | 2026-12-24 | `refs/ref-obsidian-app.png`（964×590，元素截图） | 同上更完整的窗口细节：三栏（文件树 / 编辑器 / 图谱标签）、右上标签关闭 ×、文件夹折叠箭头、`#evergreen` 标签、紫色引用条、底部状态栏“1 backlink · 206 words”。 |
| https://obsidian.md/tailwind.css?v=c9f85c37 与 https://publish.obsidian.md/app.css | 2026-12-24 | 抓取到的 CSS（未单独截图） | 官方默认主题变量：`--color-base-00…100` 两套色阶、`--color-accent: hsl(var(--accent-h), …)`（默认 `--accent-h: 258; --accent-s: 88%; --accent-l: 66%` → `#8a5cf5`）、`--radius-s/m/l/xl: 4/8/12/24px`、`--ribbon-width: 44px`、`--font-text-size: 16px`、`--font-ui-small: 13px`、`--font-ui-smaller: 12px`、`--font-ui-medium: 15px`、`--h1-size: 1.618em`、`--h2-size: 1.462em`、`--h3-size: 1.318em`、`--line-height-normal: 1.5`、`--background-primary: var(--color-base-00)`、`--background-secondary: var(--color-base-20)`、`--background-modifier-border: var(--color-base-30)`、`--blockquote-border-color: var(--interactive-accent)`、`--checkbox-radius: var(--radius-s)`。 |
| https://help.obsidian.md/ | 2026-12-24 | `refs/ref-obsidian-help.png`（1440×900 浅色） | 帮助站自身就是 Obsidian Publish 的应用式布局：浅色白底正文、`#f6f6f6` 侧栏与搜索框、选中行浅灰、左侧当前文档高亮、右侧 "On this page" 大纲；正文 16px / 1.5，大号粗体 H1，链接带下划线，callout 为浅色底 + 彩色左条。 |
| https://help.obsidian.md/Linking+notes+and+files/Internal+links | 2026-12-24 | `refs/ref-obsidian-help-internal.png`（1440×900 浅色） | 同上；侧栏宽度约 300px，正文最大宽度约 800px；右侧图谱 + 大纲；浅色下正文 `#222`、次要文字 `#5c5c5c`。 |
| https://help.obsidian.md 文档内嵌的真实应用截图（Publish 公开缓存 `publish-01.obsidian.md/cache/f786db9fac45774fa4f0d8112e232d67`，`Attachments/Backlinks.png`） | 2026-12-24 | `refs/ref-obsidian-help-app.png`（1868×910 浅色） | 真实应用界面（浅色）：标签栏、激活标签白底、编辑器正文与 H1；右侧反链面板分 "Linked mentions" / "Unlinked mentions" 两组，组头有折叠箭头，命中的 `[[…]]` 用黄色高亮；双链文字为紫色。复用了分组、折叠箭头、命中高亮的反链卡片。 |
| 同上缓存 `Attachments/internal-links-header.png` | 2026-12-24 | `refs/ref-obsidian-help-link.png`（1548×890 浅色） | 真实应用里的双链补全 / 快速切换弹窗：圆角白底浮层、选中的第一行浅灰、标题 + 次级路径两行结构、右侧 H2 提示、底部 "Type # … " 键盘提示行。复用了弹窗的标题 + 路径两行条目与底部键盘提示。 |

观察采纳的设计语言（并落到 `index.html`）：

- **字体**：UI 与正文用 Inter（Obsidian `--font-default` 里也把 Inter 列为回退），代码用 JetBrains
  Mono。层级按官方 `app.css`：正文 16px / 1.5，H1 1.618em/700，H2 1.462em/600，H3 1.318em/600，
  UI 13px、辅助 12px、11px；代码块 13px；状态栏 11px。
- **颜色**：两套 `color-base` 色阶——浅色 `#ffffff / #fcfcfc / #fafafa / #f6f6f6 / #efefef / #e4e4e4 /
  #dadada / #bdbdbd / #ababab / #707070 / #5c5c5c / #222222`；深色 `#1c1c1c / #212121 / #232323 /
  #282828 / #2e2e2e / #333333 / #3f3f3f / #555555 / #666666 / #999999 / #b3b3b3 / #dadada`。
  语义映射：编辑区 / 主背景 = base-00，侧栏 / 标签栏 / 右栏 = base-20，边框 = base-30，
  正文 = base-100，次要 = base-70，最弱 = base-50。强调色沿用 `hsl(258 88% 66%)`（`#8a5cf5`），
  只用于双链、标签、引用条、勾选框、选中 / 焦点。链接与标签文字浅色用 `#6d43e0`、深色用 `#b9a3fb`
  以保证对比度。标签胶囊：`--accent-soft` 底 + 999px 圆角。选中文字 `hsla(258,90%,66%,.32–.42)`。
- **形状 / 密度**：圆角 4 / 8 / 12px 三档；树行 26px 高、内边距 3px 8px、8px 圆角；标签栏 38px、
  标签高 30px、顶部 6px 圆角；ribbon 44px；status bar 26px；主区 / 编辑区分隔线 1px；编辑器左右留白
  28px（移动端 16px），阅读列最大 700px。
- **布局**：ribbon（44px）→ 文件树（264px）→ 主列 = 标签页栏 + 编辑 / 阅读双栏 + 右栏（296px）+
  底部状态栏。移动端换成：顶部标题栏 + 编辑 / 阅读切换条 + 单栏 + 底部五项导航，左右侧栏变抽屉。
- **动效**：树箭头旋转 120ms、抽屉 / 侧栏滑入 220ms、遮罩淡入 180ms；`prefers-reduced-motion`
  下全部关闭。参考站本身没有重动效，因此只保留这类功能过渡。
- **深色**：首页与 hero 窗口是深色，官方 `app.css` 深色色阶作为深色主主题；浅色取自帮助站与
  帮助文档截图。深色不是反相：表面层级、发丝边线、强调色角色保持一致，只替换色阶。

## 主题契约

- `<html data-theme="light|dark">` 为唯一真相；`<head>` 内联脚本在首屏前先读
  `localStorage["atlas-theme:obsidian"]`，否则读 `matchMedia('(prefers-color-scheme: dark)')`。
- 页面只有一个可见的 `data-theme-toggle` 按钮（标签页栏右上，移动端同位置仍可见），带随主题更新的
  `aria-label`（`Switch to light theme` / `Switch to dark theme`）和 `data-tip`；点击翻转并写回
  `localStorage`，刷新后保持。
- 配色是同一组变量的两个块：`:root`（浅色）与 `html[data-theme="dark"]`（深色）。变量覆盖背景 / 表面 /
  边框 / 文字 / 强调 / 链接 / 标签 / 代码 / 选区 / hover / 高亮 / callout 色 / 滚动条 / 阴影 / 遮罩，
  组件规则不写死 hex。浅色 ↔ 深色翻转的是表面色阶、边框、文字对比、阴影强度、callout 与高亮；
  强调色角色、结构、圆角、字号层级和交互不变。
- 深色主主题下 `preview.png` 与 `preview-dark.png` 相同；浅色见 `preview-light.png`；移动端见
  `preview-390.png`。

## 页面结构（`index.html`，无构建步骤）

- `nav.ribbon`：品牌几何标 + Files（开合文件树）、Search（聚焦侧栏搜索）、Quick switcher、Daily note
  （打开 `2026-12-24`）、New note；底部一个面板开合按钮（Outline & backlinks）。带 `data-tip` 悬浮提示。
- `aside#sidebar-left`：库头（Meridian · 12）、搜索框（实时过滤、清除按钮）、新建 / 折叠全部 / 排序
  （A–Z ↔ Z–A）按钮、可折叠文件夹树（根笔记 `Home` + 4 个文件夹 + 11 条子笔记；文件夹带数量与折叠
  箭头，当前笔记高亮）、底部库信息。
- `header.tabbar`：移动端菜单按钮（仅 ≤900px）、移动端标题、标签页（关闭 ×、`+` 新建）、分栏切换
  按钮（仅桌面）、主题切换按钮。
- `section.editor-pane`：CodeMirror 5 编辑器（`tessera-markdown` 模式 = markdown + overlay 高亮
  `[[双链]]` / `![[嵌入]]` / `#标签` / `==高亮==` / `**粗体**`；隐藏行号、自动换行、当前行高亮）。
- `section.preview-pane`：marked 渲染的阅读视图（GFM）。后处理：代码块语言头、`> [!type]` callout、
  `![[笔记]]` 嵌入卡片、可点击任务清单、wikilink（未解析加虚线）、`#tag` 胶囊、`==高亮==`、
  表格横向滚动包裹、标题 id。
- `aside#sidebar-right`：Outline / Backlinks 两个标签（带数量徽标）、关闭按钮；大纲按 H1–H4 缩进，
  点击滚动阅读区；反链卡片显示来源标题、次数、上下文（命中链接 `<mark>`），点击跳转。
- `footer.statusbar`：反链数、字符数、词数、预计阅读时间、当前模式（Editing / Reading / Split view）。
- `div.overlay#switcher-overlay`：快速切换弹窗（输入过滤、标题 + 所在文件夹两行、↑↓ 选中、
  Enter 打开、Esc 关闭、点空白关闭、`aria-activedescendant`）。
- 移动端：`div.mobile-panes`（Edit / Read 切换）+ `nav.mobilenav`（Files / Search / New / Jump / Panel）。

## 交互

- 切换笔记（文件树 / 标签 / 反链 / 快切 / 嵌入卡片 / 大纲跳转后）；标签页关闭（关闭当前页后切到相邻页，
  无页时回到 Home）；新建笔记（自动命名 `Untitled note N`、加入 Field Notes、打开并聚焦编辑器）。
- 文件树：文件夹折叠 / 展开、全部折叠 / 展开、排序切换；搜索按标题 / 文件夹 / 标签过滤并自动展开命中
  文件夹；无结果空态。
- 编辑 ↔ 阅读实时同步（120ms 防抖）：编辑更新预览、大纲、反链计数、状态栏与词数；阅读视图任务清单
  勾选回写源文本（对应第 n 个 `- [ ]`）并重新渲染；点击 `[[双链]]` / 嵌入标题跳转笔记。
- 快速切换：`Ctrl/Cmd+O` 或 `Ctrl/Cmd+K`、ribbon、移动端 Jump 按钮；前缀匹配优先；键盘导航。
- 面板：左树开合、右侧栏 / 抽屉开合、分栏循环 both → edit → preview；`Esc` 关闭弹窗与移动抽屉；
  遮罩点击关闭。
- 主题切换（持久化）；Daily note；移动端 Edit / Read 切换；响应式断点切换时清理抽屉状态。
- 全部按钮可键盘聚焦；标签页支持 Enter / Space 激活。

## 响应式

- ≥1201px：三栏（ribbon 44 + 树 264 + 主列；主列内右栏 296 常显）。
- ≤1200px：右栏变为右侧抽屉（`position: fixed`，滑入 220ms，遮罩），ribbon 的 panel-right 按钮开合；
  1024×900 实测主列 716px，编辑 / 阅读各 358px。
- ≤900px：ribbon 隐藏；文件树变左侧抽屉（宽 `min(86vw, 320px)`）；顶部栏（菜单 + 标题 + 主题）；
  编辑 / 阅读变单栏并出现 Edit / Read 切换条（默认 Read）；底部五项导航；状态栏只留反链数与词数；
  阅读列 15px。
- 横向溢出实测：1440 / 1280 / 1024 / 768 / 390 / 360 六档 `documentElement.scrollWidth` 均等于
  `clientWidth`（见验收）。长代码块、表格在各自容器内横向滚动，不撑开页面。

## 本地 vendored 库

| 库 | 版本 | 来源 | 本地路径 | License |
| --- | --- | --- | --- | --- |
| CodeMirror 5 | 5.65.20 | npm `codemirror@5.65.20`（unpkg 下载）/ https://github.com/codemirror/codemirror5 | `vendor/codemirror/lib/codemirror.{js,css}`、`mode/{markdown/markdown,xml/xml,meta,javascript/javascript,shell/shell}.js`、`addon/mode/overlay.js`、`addon/selection/active-line.js`、`LICENSE` | MIT |
| marked | 15.0.12 | npm `marked@15.0.12`（unpkg 下载）/ https://github.com/markedjs/marked | `vendor/marked.min.js`、`vendor/marked.LICENSE.md` | MIT |
| Lucide | 1.96.0 | npm `lucide@1.96.0`（unpkg 下载）/ https://lucide.dev/ | `vendor/lucide.min.js`、`vendor/lucide.LICENSE` | ISC |
| Inter | @fontsource/inter 5.2.5；字体本身 4.x | jsDelivr `@fontsource/inter@5.2.5/files/inter-latin-{400,500,600,700}-normal.woff2` / https://rsms.me/inter/ | `vendor/fonts/inter-latin-*-normal.woff2`、`vendor/fonts/OFL-Inter.txt` | OFL-1.1 |
| JetBrains Mono | @fontsource/jetbrains-mono 5.2.5 | jsDelivr `@fontsource/jetbrains-mono@5.2.5/files/jetbrains-mono-latin-{400,500}-normal.woff2` / https://www.jetbrains.com/lp/mono/ | `vendor/fonts/jetbrains-mono-latin-*-normal.woff2`、`vendor/fonts/OFL-JetBrainsMono.txt` | OFL-1.1 |

实现说明：

- 编辑器用 **CodeMirror 5 UMD**（经典 `<script>`），在 `file://` 下直接可用；CodeMirror 6 是裸 ESM，
  `file://` 下会被 CORS 拦截，故不采用。`gfm` 在 CM5 不是独立模式名，页面用
  `CodeMirror.getMode(config, { name: 'markdown', fencedCodeBlockHighlighting: true })`，再用
  `CodeMirror.overlayMode(..., false)` 叠加双链 / 标签 / 高亮 / 粗体着色，并注册为 `tessera-markdown`。
  规则里必须通过 `CodeMirror.defineMode` 注册：直接把 mode 对象传给 `mode:` 会被当作 spec 找不到。
- 阅读视图用 **marked 15**（UMD，全局 `marked.parse`），wikilink、嵌入、callout、任务清单、标签、
  `==高亮==` 由页面自己的 DOM 后处理完成（marked 无 Obsidian 语法）。
- 图标全部 **Lucide**（`<i data-lucide="…">` + `lucide.createIcons()`），动态渲染后重跑；已确认重复调用
  不会复制已生成的 SVG。
- 字体本地 `@font-face`；运行时零网络请求（见验收）。
- 没有引入组件 / CSS 框架（无 Tailwind、无 React）：外壳、文件树、标签栏、分栏、面板、弹窗与主题层
  都是手写 CSS 变量 + 原生 JS；仅编辑器、Markdown 解析、图标、字体四处第三方。

## 验收结果（headless Chromium 159，`file://`）

- `node /tmp/atlas-tools/verify.mjs obsidian` → `ok obsidian`（1440/1280/1024/768/390/360 无横向溢出、
  0 console error、`prefers-color-scheme` 浅 / 深分别得到 `data-theme=light/dark`、两主题 body 背景不同、
  `[data-theme-toggle]` 点击翻转并在 reload 后保持、所需截图齐全）。
- 1440×900 首屏（深色）：`documentElement.scrollWidth = clientWidth = 1440`；主列 1132px；
  `ribbon 44 + 树 264 + 右栏 296`；阅读列正文 16px / 行高 1.5；CodeMirror 有 46 个带 `cm-*` 的 token
  span（标题、标签、引用、代码等着色生效）；预览含 2 个 `#tag`、7 个 `.wikilink`、3 个任务复选框
  （1 个已勾）、1 个代码块、1 个 callout、1 个嵌入卡片、6 条大纲；反链 8 条；状态栏
  `8 backlinks · 1,102 characters · 162 words · 1 min read · Split view`。
- 字体：`document.fonts` 报告 Inter 400/500/600/700 与 JetBrains Mono 400 已加载；
  `document.fonts.check('16px Inter')` 与 `'400 13px "JetBrains Mono"'` 均为 true。
- 请求：全程 0 个非 `file:` / `data:` 请求，0 条 console error / pageerror。
- 文件树：初始 16 行（1 根笔记 + 4 文件夹 + 11 子笔记）；折叠 Field Notes 后 12 行、
  `aria-expanded=false`；全部展开后恢复。
- 搜索：输入 `review` 后只剩 `Projects` 与 `Weekly review 2026-W51` 两行（1 条笔记）。
- 任务清单：点击第 2 个未勾选项后，源文本 `- [x]` 从 1 处变 2 处，DOM 已勾数 2。
- 分栏：点击分栏按钮循环 `both → edit → preview → both`；计算样式分别为
  editor/preview = `flex/none`、`none/flex`、`flex/flex`。
- 反链：切到 Backlinks 标签显示 8 条；点第一条 `2026-12-24` 后激活标签与 H1 均为 `2026-12-24`。
- 快速切换：`Ctrl+O` 打开，输入 `atten` 只剩 `Literature note — Slow Attention`；`Esc` 后 `hidden`；
  另一轮输入 `e` 显示 10 条（所有标题含 e 的笔记）；输入 `weekly` + Enter 打开 `Weekly review 2026-W51`。
- 面板：ribbon 开合左树后 `display: none`；开合右栏后 `display: none`；再次点击恢复。
- 新建笔记：标签 4→5（此前反链打开了 `2026-12-24`）、`Untitled note 1` 激活、库计数 12→13、
  `12 notes → 13 notes`，H1 `Untitled note 1`。
- Daily note：激活 `2026-12-24`。
- 大纲跳转：点击 “Open questions” 后 `#preview-scroll.scrollTop = 526`，该项获得 `is-active`。
- 编辑同步：在编辑器插入 `> typed probe` 后预览文本包含它，词数 162→164、字符 1,102→1,117。
- 主题：切换后 `data-theme=light`、`localStorage["atlas-theme:obsidian"]=light`、label 变为
  `Switch to dark theme`，reload 后仍为 light；`[data-theme-toggle]` 数量为 1。
- 宽度（深色，900 高）：1440 → sw/cw 1440/1440；1280 → 1280/1280；1024 → 1024/1024
  （右栏 `position: fixed`，开抽屉后 `transform: none`、`right = 1024`）；768 → 768/768（ribbon
  `none`、树与右栏 fixed、底部导航 + 移动切换条 flex）；390 → 390/390。
- 移动端 390×844：默认显示阅读单栏（editor `none`、preview `flex`），Edit/Read 中 Read 为 active；
  主题按钮可见；顶栏菜单打开左侧抽屉（树 16 行、`transform: none`），点右侧遮罩关闭；切到 Edit 后
  editor `flex`、preview `none`、CodeMirror 宽 390；底部 Jump 打开快速切换并跳到 `Weekly review 2026-W51`。
- 直接 CDP 复核（`chromium --headless=new --no-sandbox --disable-gpu --remote-debugging-port=9345 --user-data-dir=/tmp/cdp-obsidian`，`/tmp/obsidian-work/cdp_obsidian.py`）：1440×900 与 390×844 两档 `scrollWidth = clientWidth`（1440/1440、390/390）；390 下 ribbon `none`、编辑区 `none`、阅读区 `flex`、底部导航 `flex`；移动抽屉开合（Escape 关闭）后仍 390/390；快速切换按钮打开并输入 `weekly` 只剩 `Weekly review 2026-W51`；0 exception、0 远程请求。CDP 未注入配色偏好时 `data-theme` 解析为 `light`（`prefers-color-scheme` 默认浅色），与契约一致。
- 截图清单：`preview.png` / `preview-dark.png`（1440×900 深色）、`preview-light.png`（1440×900 浅色）、
  `preview-390.png`（390×844 深色）、`refs/state-switcher.png`、`refs/state-folders.png`、
  `refs/state-embed.png`、`refs/state-light.png`（反链面板）、`refs/state-mobile-drawer.png`。

## 已知限制

- 笔记数据全部内嵌在页面里（`<script type="application/json">` + 各条 `<script type="text/markdown">`），
  编辑仅在本次会话的内存中生效，刷新后恢复原文；没有真实文件系统、没有插件系统、没有图谱视图。
- 嵌入 `![[笔记]]` 只渲染来源笔记的标题 + 文本摘要，不是真正的实时转写；callout / 任务 / wikilink /
  标签都是 marked 之后的 DOM 后处理，不是 Obsidian 的解析器。
- 参考站是营销首页与帮助站（Publish）：帮助站是浅色，首页 hero 与官方 `app.css` 是深色；两套色阶都
  来自官方样式表。未获取 Obsidian 桌面安装包，因此未核对桌面端真实窗口截图之外的细节（如本地设置面板）。
- 宽度 1200px 以下右栏、900px 以下左侧栏是抽屉式覆盖层（不是浮窗）；抽屉打开时背景内容被遮罩禁用点击。
- 参考截图中帮助文档内嵌的应用截图来自 `publish-01.obsidian.md` 的公开 Publish 缓存（`Backlinks.png`、
  `internal-links-header.png`），已在 refs 表注明来源与 URL。

## 可调分栏（2026-12-25）

桌面分栏可调：左栏（`--sidebar-w`，180px–40%）、编辑/预览分隔（`--editor-w`，280px–75%）、右栏（`--right-w`，200px–40%）；收起对应栏时分隔条隐藏，≤1200px 右栏变抽屉、≤900px 左栏变抽屉时也隐藏。持久化键 `atlas-split:obsidian`。
