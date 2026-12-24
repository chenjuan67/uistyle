# jetbrains — JetBrains New UI 案例（Sable IDE）

风格：JetBrains IDE 的 New UI。案例是一个虚构桌面 IDE **Sable**（示例项目 `estuary`，TypeScript/Node）：
主主题为**深色**（`preview.png`、`preview-dark.png`、`preview-390.png`），另出浅色（`preview-light.png`）。
产品名、项目、代码、运行配置、通知与测试数据全部虚构；没有使用 JetBrains 的 logo、产品截图、品牌插画或文案。

## 真实参考（均已实际打开，查看日期 2026-12-24）

| # | 来源 / URL | 截图证据 | 实际观察 & 复用 |
|---|---|---|---|
| 1 | New UI 官方帮助页 — https://www.jetbrains.com/help/idea/new-ui.html | `refs/ref-jetbrains-help-newui.png`（页首）、`refs/ref-jetbrains-help-newui-shot.png`（滚动到官方 New UI 截图 `new_ui_overview.png`） | 页面正文："simplified main toolbar, new tool window layout, new themes, and updated icons"。官方截图里可见：窗口顶部是项目选择器 + 运行配置小组件（配置名、绿色运行、调试）+ 搜索框 + 设置；左侧竖排工具窗口条；项目工具窗标题 `Project ⌄` 与 24px 行高的树；编辑器标签带文件图标；右侧工具窗口条；底部状态栏右侧 `13:53 · LF · UTF-8 · 4 spaces`。案例复用了这套“顶部工具栏 / 左右 stripe / 工具窗 / 编辑器 / 状态栏”骨架，以及树、标签、状态栏的信息排列。 |
| 2 | IntelliJ Platform UI Guidelines — 用户界面概览 — https://plugins.jetbrains.com/docs/intellij/ui-overview.html | `refs/ref-jetbrains-ui-overview.png` | 原文列出默认布局：Main toolbar 在顶部；Stripes 位于左右两侧用于快速访问工具窗口；Tool windows 环绕编辑器（左/右/下）；Editor area；Status bar 在底部；容器元素为 Dialogs、Popups、Notifications、Context menus。案例按此实现 40px 工具窗条与三块岛屿（项目 / 编辑器 / 运行）。 |
| 3 | IntelliJ Platform UI Guidelines — 排版 — https://plugins.jetbrains.com/docs/intellij/typography.html | `refs/ref-jetbrains-typography.png` | 原文：UI 字体默认 **Inter**，所有平台默认字号 **13**；H1 = 默认 +5 粗体，H2 = 默认 +3，对话框/弹窗/通知/工具窗标题用默认粗体，辅助文字 = 默认 −1，多行段落行高 +3；编辑器字体默认 **JetBrains Mono**，行号 = 编辑器字号 −1。案例采用 Inter 13px UI 字、12px/12.5px 次级文字、JetBrains Mono 13px / 20px 行高、行号 12px。 |
| 4 | IntelliJ Platform UI Guidelines — 图标 — https://plugins.jetbrains.com/docs/intellij/icons-style.html | `refs/ref-jetbrains-icons.png` | 原文：扁平几何风格、直线与 45°/90° 直角；默认图标 16×16（透明边距 1px，可见内容 14×14），工具窗口图标 13×13，行号槽/状态栏 12×12，对话框 32×32；主线 2px。案例直接用 ExpUI 16px 图标（工具窗条、树、标签、运行工具条），状态栏图标显示为 12px，弹窗图标 16–18px。 |
| 5 | IntelliJ Platform UI Guidelines 首页 — https://jetbrains.design/intellij/ | `refs/ref-jetbrains-design.png` | 该地址 200 并跳转到 `https://plugins.jetbrains.com/docs/intellij/ui-guidelines-welcome.html`；页面列出 UI Guidelines 的 Principle/Components/Icons/Typography 入口。作为指南索引核对，无额外 token。 |
| 6 | IntelliJ Community 官方 LAF 主题 JSON（Islands 主题）— https://github.com/JetBrains/intellij-community/tree/master/platform/platform-resources/src/themes/islands | 未截图（JSON 源文件，已下载解析） | 实际读取 `ManyIslandsDark.theme.json`、`ManyIslandsLight.theme.json`（另有 `ManyIslandsDarcula`、`HighContrast`）。见下方 token 表；此外 `StripeToolbar.Button.size = "37,40"`、`Tree.rowHeight = 24`（compact 22）、`Tree.border = "4,12,4,12"`、`TabbedPane.tabHeight = 40` / `tabSelectionArc = 4`、`TabbedPane.tabInsets = "0,12,0,12"`、`ToolTip.borderCornerRadius = 6`、`StatusBar.topBorderWidth = 0`、`TitlePane.Button.preferredSize = "40,40"`、`TextField.minimumSize = "49,28"`。 |
| 7 | `IslandSchemeDark.xml`（同上目录）与 `platform/platform-resources/src/themes/Light.xml` | 未截图（XML 源文件，已下载解析） | 深色编辑器配色取自 Islands Dark 方案：正文 `#BCBEC4`、关键字 `#CF8E6D`、字符串 `#6AAB73`、数字 `#2AACB8`、注释 `#7A7E85`、函数 `#56A8F5`、局部变量/字段 `#C77DBB`、注解 `#B3AE60`、错误 `#F75464`、当前行 `#1F2024`、编辑器背景 `#191A1C`。浅色取自 IntelliJ Light 方案：正文 `#080808`、关键字 `#0033B3`、字符串 `#067D17`、数字 `#1750EB`、注释 `#8C8C8C`、函数声明 `#00627A`、注解 `#9E880D`、紫色标识 `#871094`。案例的代码高亮按这些值实现（行号槽颜色来自 LAF 的 gray 值）。 |
| 8 | https://www.jetbrains.com/idea/new-ui/ | 无截图 | 实际 200，但被重定向到通用的 https://www.jetbrains.com/idea/?var=2（标题为 "IntelliJ IDEA: Java and Kotlin IDE..."），不是 New UI 专页；只记录为“已检查、未作为设计依据”，截图未保留。 |

未采用的来源：JetBrains 品牌插画、产品截图、logo；`@jetbrains/ring-ui`（见下）。

## Token（两套配色写在同一组 CSS 变量里）

主主题（深色）来源 `ManyIslandsDark.theme.json`，浅色来源 `ManyIslandsLight.theme.json`，均为 2026-12-24 的 master 版本。

| 角色（变量） | 浅色 | 深色 | 来源 / 说明 |
|---|---|---|---|
| 窗框 `--win-bg` | `#E9EAEE` | `#26282C` | `main-window-bg` = layer-0-bg（gray-150）/ layer-1-bg（gray-30） |
| 岛屿 `--island-bg` | `#FFFFFF` | `#191A1C` | `editor-bg` 与 `tool-window-bg` = layer-2-bg（white）/ layer-0-bg（gray-10）：浅色岛屿比窗框亮，深色岛屿比窗框暗 |
| 岛内次层 `--island-inline` | `#F7F8F9` | `#212326` | `tool-window-bg-inline` / `layer-0-bg-inline` |
| 岛边 `--border` | `#E9EAEE` | `#26282C` | `tool-window-border`（深色与窗框同值，靠明度差分层） |
| 分隔线 `--divider` | `#DFE1E5` | `#33353B` | 深色 = gray-40；浅色在 gray-140 `#DDDFE4` 与 `editor-border-alt` `#E8E9ED` 之间手动微调 |
| 文字 `--text` / `--text-soft` | `#000000` / `#383A42` | `#D1D3D9` / `#C3C5CB` | `text-default`（black / gray-130）；次级文字取 IntelliJ 常见正文灰（dark 用 gray-120） |
| 弱化 `--muted` / `--faint` | `#5F6269` / `#73767C` | `#9FA2A8` / `#73767C` | `text-muted`（gray-70 / gray-100）；`text-secondary`（gray-80） |
| 强调 `--accent` | `#3871E1` | `#3871E1` | `accent-brand-bg` = blue-80，两套主题同值 |
| 选中 `--sel` / 激活标签 `--tab-sel` | `#D0DFFE` / `#E3EBFE` | `#2A4371` / `#233558` | `selection-bg-active`（blue-140 / blue-50）；`tab-selected-bg-active`（blue-150 / blue-40） |
| 悬停 `--hover` | `rgba(0,0,0,.07)` | `rgba(255,255,255,.09)` | `toolbar-bg-hovered` = `#00000012` / `#FFFFFF17` |
| 弹窗 `--pop-bg` / `--pop-border` | `#FFFFFF` / `#DFE1E5` | `#26282C` / `#33353B` | `popup-bg`（white / layer-1-bg）；边框取 `popup-border` 附近值（浅色略加深以便在白底上可见） |
| 状态色 `--ok` / `--warn` / `--err` / `--link` | `#338555` / `#A56906` / `#C54E58` / `#2F5EB9` | `#6DB083` / `#D59637` / `#F57E84` / `#71A1FE` | green-80/100、yellow-80/100、red-80/100、`text-link` |
| 代码 `--code-*` | 见上（IntelliJ Light） | 见上（Islands Dark） | `Light.xml` / `IslandSchemeDark.xml`；当前行 `#F7F8F9` / `#1F2024`，断点 `#E55765` / `#F75464` |
| 滚动条 `--thumb` | `rgba(0,0,0,.22)` | `rgba(255,255,255,.2)` | 参考主题的 ScrollBar thumb 半透明值（`#80808059` 等）按可读性调整 |
| 阴影 | `0 0 0 1px rgba(0,0,0,.05), 0 10px 30px rgba(0,0,0,.18)` | `0 0 0 1px rgba(0,0,0,.4), 0 14px 36px rgba(0,0,0,.55)` | 只用于弹出层（Search Everywhere、通知气泡）；岛屿与工具栏不使用阴影，与主题的 `Island.borderColor = tool-window-bg-alt` 一致 |

`html[data-theme]` 之外的组件规则全部只引用变量；核查结果：`:root` / `html[data-theme="dark"]` 两个 token 块之后，`<style>` 里含 hex 的行数为 **0**，`<body>` 内联样式含 hex 的数量为 **0**。

## 排版与尺寸（实测）

- UI 字体 **Inter** 13px（guideline 默认），次级文字 12–12.5px；编辑器 **JetBrains Mono** 13px、行高 20px；kbd 用 JetBrains Mono 10px。
- 窗口：主工具栏 40px，状态栏 24px（`StatusBar.topBorderWidth = 0`，无上边线），工具窗条 40px 宽，条纹按钮 28×28（主题里带文字的 `StripeToolbar.Button` 是 37×40，这里只放图标，收紧到 28px 方块）。
- 岛屿：圆角 8px，1px 边框，块间距 6px（由窗框露出形成“岛屿”缝）。项目工具窗 236px（≥1280px 时 252px）；运行面板 216 / 224px。
- 树：行高 24px（主题 `Tree.rowHeight = 24`），12.5px 字，16px 文件图标，12px 折叠箭头。
- 编辑器标签：高 32px、圆角 7px 7px 0 0，激活态底色 = `--tab-sel`（主题 `TabbedPane.tabHeight = 40` 是通用标签高度，编辑器标签在此收紧到 32px）。面包屑 28px。
- 代码区：行号槽 44px + 断点槽 18px，当前行高亮，警告行波浪下划线，点击行号槽可切换断点（红点 `#E55765` / `#F75464`）。
- 过渡：按钮/标签 hover 120ms ease；弹窗 140ms 由 0.985 放大淡入；通知气泡 180ms 自上方 6px 淡入；`prefers-reduced-motion` 下全部关闭。参考来源都是静态文档/主题 JSON/截图，没有可直接观察的动效参数；这些时长是按桌面 IDE 的克制手感自定的，已如实记录。

## 页面结构（`index.html`，无构建步骤，file:// 直接打开）

- **主工具栏**：hamburger（<768 显示）、项目 chip `estuary`、分支 chip `main`、运行配置小组件（`api: dev` + 绿色运行 + 调试 + 更多）、Search Everywhere 触发按钮（带 `Ctrl K` 键帽）、通知铃、主题切换、纯装饰窗口按钮（`aria-hidden="true"` 的 `─ ▢ ✕`，无事件）。
- **左侧工具窗条**：Project（选中态为品牌蓝底白图标）、Run、Debug、Problems，底部 Settings（打开通知说明）。
- **项目工具窗（岛屿）**：`Project` 标题 + 过滤/更多按钮、文件过滤输入框、10 个文件的树（`estuary / src / tests / …`），文件夹可折叠，文件点击打开/激活编辑器标签。
- **编辑器（岛屿）**：标签条（router.ts、ledger.ts、queue.ts、package.json，可点切换、可 `×` 关闭）、面包屑（`estuary › src › router.ts › handleRoute()`）、行号 + 断点槽 + 语法高亮的代码区（10 个文件内容，TS/JSON/Markdown/GitIgnore 四种高亮器）。
- **运行工具窗（岛屿）**：Run / Debug / Problems / Terminal 四个圆角标签页；Run 控制台可重跑/停止/暂停，状态文字在标题栏右侧；Problems 列出 `src/queue.ts:10`（deprecated）与一条 note；Terminal 为 `npm test` 输出；Debug 为线程 + 变量视图。
- **右侧工具窗条**：Notifications（切换通知）、Services、Commit（后两者打开对应通知）。
- **状态栏**：`main`、`1 warning`、`Ln 13, Col 18`、`LF`（点击切 CRLF）、`UTF-8`、`4 spaces`（点击切 2）、语言标签、`412 of 2048 MB`。点击均可交互（问题计数打开 Problems，分支/内存/语言弹出通知）。
- **通知气泡**：右上固定 `top: 44px`，宽 348px（≤767px 时移到底部 `bottom: 30px` 并贴边），含图标、标题、正文、主按钮（`Show output` / `Show log`）与关闭按钮；最多同时 2 条；铃可整体显示/隐藏。
- **Search Everywhere 弹窗**：分类标签 All / Classes / Files / Symbols / Actions，输入框（自动聚焦），25 个初始条目（3 classes、10 files、6 symbols、6 actions），分组标题、匹配子串高亮、`↑ ↓` 选择、`Enter` 打开（文件/类/符号）或执行（Run、Debug、Show Problems、Open Terminal、Toggle Theme、Close All Tabs），`Esc` 或点遮罩关闭，`Ctrl/Cmd+K` 全局打开。
- **移动端（<768px）**：顶部 hamburger + 项目 chip + 搜索/运行/铃/主题；下面一条 `Editor | Project | Run` 视图切换条；同一时间只显示一块全高面板（Project 打开后点文件自动切回 Editor；Run 视图全高）。工具窗条、窗口按钮、右侧条隐藏。

## 交互清单（全部可点）

1. 项目树：文件夹折叠/展开（箭头与文件夹图标同步切换）、`Filter files` 实时过滤、文件点击打开/激活标签、`Collapse all`。
2. 编辑器标签：点击切换；`×` 关闭（激活标签关闭后自动切到相邻标签）；全部关闭时显示空态。
3. 代码区：点击任意行更新 `Ln x, Col y`；点击断点槽添加/移除红点；`src/queue.ts` 第 10 行有波浪警告线。
4. 运行面板：Run 重跑（先 “Running…”，约 0.9s 后写入 `[dev] api listening…` 与 `Process finished with exit code 0` 并弹出通知）、Stop（写入 SIGTERM 行、状态 Stopped）、Pause（切到 Debug 并弹通知）、Problems 行点击跳到对应文件/行。
5. 状态栏：`LF↔CRLF`、`4 spaces↔2 spaces`、warning 计数打开 Problems、分支/内存弹出通知。
6. 通知：铃切换显示、`×` 关闭单条、主按钮执行动作并移除气泡。
7. Search Everywhere：见上；`Ctrl K` 与 `Ctrl/Cmd+Shift+F10`（运行）全局快捷键。
8. 主题切换：`data-theme-toggle`，见下。

## 库（全部离线 vendor，运行时 0 网络请求）

| 本地路径 | 来源 | 版本 | 许可 | 用法 |
|---|---|---|---|---|
| `vendor/tailwind.js` | Tailwind CSS Play CDN 构建（https://github.com/tailwindlabs/tailwindcss，自 https://cdn.tailwindcss.com 下载） | 3.4.16 | MIT（`vendor/licenses/LICENSE-tailwind.txt`） | 布局/间距/字号工具类；内联 `tailwind.config` 把颜色映射到 CSS 变量（`win`、`island`、`ink`、`muted`、`accent` 等） |
| `vendor/lucide.min.js` | Lucide（https://github.com/lucide-icons/lucide） | 0.468.0 | ISC（`vendor/licenses/LICENSE-lucide.txt`） | 少量通用图标：hamburger、铃、弹窗关闭、主题日月（`lucide.createIcons()`） |
| `vendor/expui/*.svg` | IntelliJ Platform ExpUI 图标集（https://github.com/JetBrains/intellij-community/tree/master/platform/icons/src/expui） | master，2026-12-24 抓取 | Apache-2.0（每个 SVG 头部声明；`vendor/licenses/LICENSE-apache-2.0.txt`） | 53 个图标基名 / 94 个 SVG 文件（41 组亮暗配对 + 12 个仅浅色的文件类型图标）：`toolwindows/`、`run/`、`general/`、`status/`、`vcs/`、`ide/`、`runConfigurations/`、`fileTypes/`、`nodes/`（folder） |
| `vendor/fonts/fonts.css` + `*.woff2` | Inter（https://fonts.google.com/specimen/Inter）与 JetBrains Mono（https://www.jetbrains.com/lp/mono/），Google Fonts 子集 | Inter 4.001（fontconfig `fontversion` 262210）；JetBrains Mono 2.211（144900）；各 400/500/600/700 | SIL OFL 1.1（`LICENSE-inter.txt`、`LICENSE-jetbrains-mono.txt`） | UI 与代码字体，本地 `@font-face` |

图标通过 CSS 变量切换：`.expui{background:var(--ic)}`，深色下 `background-image:var(--icd)`；`--ic/--icd` 由注入的 `.i-<name>` 规则提供（指向 `_dark` 变体，没有 `_dark` 的文件回退到同一文件）。

**`@jetbrains/ring-ui` 已核查、未采用**：`npm pack @jetbrains/ring-ui@7.0.138`（Apache-2.0，tarball 306,383 字节）解包 2.8MB，`main`/`module` 均为 `null`，只带 `components/` 下的 React 源码与 webpack/Babel 配置，`peerDependencies` 要求 `react >= 18`、`react-dom >= 18`、`webpack >= 5`，依赖里还有 `@jetbrains/icons`、`react-virtualized`、`highlight.js`、`focus-trap` 等。它的样式基于 `--ring-*` 变量（`components/button/button.css` 用 `--ring-button-border-radius` / `--ring-button-font-size`），是 JetBrains **Web 产品**的组件语言，不是 IDE New UI 的岛屿布局、24px 树行、40px 工具窗条和 13px Inter 界面字。预构建版是另一个包 `@jetbrains/ring-ui-built`，仍需引入 React 运行时；为一个 case 页面打包 React + Ring UI 过重且外观不对，所以页面用手写组件（Tailwind 工具类 + 语义 CSS 变量 + 原生 JS），图标改用官方 ExpUI，字体用官方指南指定的 Inter / JetBrains Mono。

## 主题契约（both）

- `<html data-theme="light|dark">` 为唯一事实源，CSS 通过 `html[data-theme="dark"]` 选择深色块。
- `<head>` 内联脚本首屏前解析：先读 `localStorage["atlas-theme:jetbrains"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`。
- 唯一可见切换按钮 `#themeBtn` 带 `data-theme-toggle`，`aria-label` 随主题在 `Switch to dark theme` / `Switch to light theme` 间切换；点击翻转并写回 localStorage。
- 两套配色是同一组变量的两个块（`:root` 与 `html[data-theme="dark"]`），组件规则不硬编码 hex（实测 0 行）。
- 翻转的角色：窗框/岛屿明度关系（浅色：灰窗框 + 白岛；深色：`#26282C` 窗框 + `#191A1C` 岛）、边线与分隔线、文字/弱化文字、悬停与按下填充、选中/标签底色、弹窗底色与边框、滚动条、代码语法色、阴影强度。不变的角色：品牌蓝 `#3871E1`、强调前景白、岛屿圆角与缝宽、工具窗条几何、层级结构。
- 两个主题分别对照的参考：浅色对照官方帮助页里的 New UI 浅色截图 + `ManyIslandsLight.theme.json` + `Light.xml`；深色对照 `ManyIslandsDark.theme.json` + `IslandSchemeDark.xml`。
- 截图：`preview.png` / `preview-dark.png`（主主题深色，1440×900 首屏，md5 相同）、`preview-light.png`（浅色 1440×900）、`preview-390.png`（390×844 主主题深色）。

## 响应式

- **≥1280px**：左条 40 + 项目工具窗 252 + 编辑器 + 右条 40，运行面板 224px；主工具栏显示运行配置、搜索框 250px、窗口装饰按钮。
- **1024–1279px**：项目工具窗 236px，搜索框 170px，窗口装饰按钮隐藏，其余不变。
- **768–1023px**：右工具窗条隐藏，`#right-stripe` 让位；运行面板标题栏右侧状态文字隐藏；编辑器标签条仍可横向滚动。
- **<768px**：`Editor | Project | Run` 视图切换 + 单面板全高；工具窗条、窗口装饰隐藏；通知气泡移到底部；主工具栏只保留图标（搜索、运行、铃、主题）。

实测（CDP `Emulation.setDeviceMetricsOverride`，`document.documentElement.scrollWidth <= clientWidth`）：

| 视口 | scrollWidth / clientWidth | body | 越界元素（均在内部滚动容器内） |
|---|---|---|---|
| 1440×900 | 1440 / 1440 | 1440 / 1440 | 无 |
| 1280×800 | 1280 / 1280 | 1280 / 1280 | 无 |
| 1024×768 | 1024 / 1024 | 1024 / 1024 | 无 |
| 768×1024 | 768 / 768 | 768 / 768 | 标签条内部可滚动（client 434 / scroll 481）；代码区内部横向滚动（`.code-lines` 902） |
| 390×844 | 390 / 390 | 390 / 390 | 标签条与代码区的内部滚动 |

## 验收结果（Chromium 159 headless + CDP，file://）

- 1440×900 首屏（深色）：岛屿圆角 8px，窗框 `rgb(38,40,44)`、岛屿 `rgb(25,26,28)`；4 个标签、10 个树文件、2 条工具窗条、1 个主题切换按钮、1 条通知气泡；Inter 13px 与 JetBrains Mono 13px 均 `document.fonts.check` 为真；Tailwind 注入的规则生效。
- 交互实测：`tab_close` → 标签剩 3 个且激活相邻标签；`problem_jump` → 激活 `src/queue.ts`、光标行 10；`breakpoint` → `.cl-bp` 0→1；`run` → 0.9s 后状态 `Process finished with exit code 0`、通知 2 条、运行输出含 exit code 0；`stop` → 状态 `Stopped` 且输出含 SIGTERM；`search_open` → 25 条、输入框聚焦；`search_query("ledger")` → 5 条、5 处高亮；`search_enter` → 选中 `LedgerError`、弹窗关闭、激活 `src/ledger.ts`；`search_action` → Actions 标签 6 条；`statusbar` → `CRLF` / `2 spaces`；`stripe_project` → 面板隐藏后再显示、`aria-pressed=true`。
- 主题：切换后 `data-theme=dark`、`localStorage["atlas-theme:jetbrains"]="dark"`、`aria-label` 变为 `Switch to light theme`；刷新后仍为 `dark`；`data-theme-toggle` 数量为 1。切回浅色后窗框 `rgb(233,234,238)`、岛屿 `rgb(255,255,255)`。无存储值时用 `Emulation.setEmulatedMedia` 分别模拟 `prefers-color-scheme: dark` / `light` 重载：`data-theme` 依次为 `dark` / `light` 且 `localStorage` 保持 `null`，说明首屏脚本按系统偏好兜底。
- 移动端（390×844）：初始 `Editor` 视图，`#project-panel` display none、`#mobile-nav` flex、`.stripe` none、`.win-btns` none，编辑器高 730px；切到 Project 后项目面板 flex、编辑区 none，点文件自动回到 Editor 并激活 `src/ledger.ts`；切到 Run 后运行面板 flex 且高 730px；搜索弹窗宽 374px。
- 控制台：无 error / exception（`console = []`）；网络：`remote_requests = []`，全部请求为 `file://`（一次加载 34 个文件请求；整个交互脚本含多次重载共 357 个 `file://` 请求）。
- 提示：页面里有装饰性窗口按钮（`aria-hidden="true"`，无事件），符合“纯装饰窗口按钮”的要求。

## 未验证 / 说明

- `@jetbrains/ring-ui` 未集成（原因见上，已如实核查版本与包内容）。
- 本案例的 Prompt 未再做“隔离空目录 subagent 复现”验证（本次任务由主 agent 统一集成；`/tmp/atlas-entry-jetbrains.json` 中不含 tokens 复述）。
- 只在 Chromium 159 验证；Firefox / Safari 未测。
- 截图使用 `file://` 直接打开（与仓库要求一致），没有启动任何服务。
- README、根 `index.html`、`AGENTS.md` 与其他 `cases/` 目录未修改；根页面集成与 README 表格由主 agent 完成。

## 可调分栏（2026-12-25）

桌面分栏可调：Project 工具窗宽度（`--project-w`，170px–45%）、Run 面板高度（`--run-h`，110px–60%）；折叠项目窗、≤767px 移动单窗布局时分隔条隐藏。持久化键 `atlas-split:jetbrains`。
