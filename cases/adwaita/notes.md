# adwaita — GNOME libadwaita（浅色主主题 / 附深色）

虚构产品：**Ginkgo**（一个把笔记、文件与已连接设备放在同一个窗口里的本地优先 Linux 桌面应用）。
页面是一个可用的应用外壳：圆角浮动窗口 + 47px headerbar + 灰调侧边栏 + 盒式列表 / 分组卡片 +
开关 / toast / 搜索条 / 菜单弹层 / 对话框。所有名称、文案、数据均为虚构；没有复用任何参考站的
品牌图、logo 或文案（favicon 是自绘数据 URI 标记）。

## 参考（均于 2026-12-24 实际打开并截图）

| 来源 | URL | 截图 | 实际观察到的内容 / 复用了什么 |
| --- | --- | --- | --- |
| Apps for GNOME — Text Editor | https://apps.gnome.org/TextEditor/ | `refs/ref-apps-gnome-text-editor.png`（浅色）、`refs/ref-apps-gnome-text-editor-dark.png`（站点在 `prefers-color-scheme: dark` 下真实切换：body 背景 `rgb(45, 40, 60)`、文字 `rgb(222, 221, 218)`，banner 变暗） | 站点自身字体 `InterVariable, sans-serif`，body 文字 `rgb(61, 56, 70)`；页面提供的真实应用截图（`static.gnome.org/catalog/app-screenshot/org.gnome.TextEditor/image-1_orig.png`，1074×824）里可直接看到 libadwaita 窗口：圆角窗口，headerbar 居中粗体标题 `README.md` + 小号暗色副标题 `~/Downloads`，左侧 `Open ▾` 与 `+`，右侧搜索、菜单、圆形关闭按钮；下方 inline 标签页条；内容为等宽文本的白色 view。复用了：居中标题+副标题、左右分组工具按钮、圆形窗口按钮、headerbar 高度与白底。 |
| Apps for GNOME — Files (Nautilus) | https://apps.gnome.org/Nautilus/ | `refs/ref-apps-gnome-nautilus.png` | 应用截图（`…/org.gnome.Nautilus/grid.png`）：左侧浅灰侧边栏，选中行是圆角灰底（`Home`）而不是强调色；headerbar 中间是搜索/路径条，两侧为返回/前进、菜单、视图切换与圆形关闭；内容区纯白。复用了：侧边栏 `currentColor` 灰调选中、headerbar 中央控件区、侧栏与内容的分隔线。 |
| libadwaita 文档 1-latest | https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/ ；`css-variables.html`、`style-classes.html`、`styles-and-appearance.html`、`boxed-lists.html` | `refs/ref-libadwaita-docs.png`（浅色）、`refs/ref-libadwaita-docs-dark.png`（站点 furo 主题真实深色：`rgb(18, 18, 18)` 背景） | 文档版本 1.10.0。CSS 变量表：浅色 `--window-bg-color #fafafb`、`--view-bg-color #ffffff`、`--headerbar-bg-color #ffffff`、`--sidebar-bg-color #ebebed`、`--card-bg-color #ffffff`、`--popover-bg-color #ffffff`、`--dialog-bg-color #fafafb`、`--sidebar-border-color rgb(0 0 6 / 7%)`、`--headerbar-shade-color rgb(0 0 6 / 12%)`、`--card-shade-color rgb(0 0 6 / 7%)`、`--active-toggle-bg-color #ffffff`、accent 蓝 `#3584e4` / fg `#ffffff` / standalone 浅 `#0461be`、深 `#81d0ff`，紫 `#9141ac` / standalone 浅 `#8939a4`、深 `#fba7ff`，destructive `#e01b24`（深色 `#c01c28`），success `#2ec27e`（文字 `#007c3d` / 深 `#78e9ab`），warning `#e5a50a`（`#905400` / `#ffc252`），`--border-opacity 15%`、`--dim-opacity 55%`、`--window-radius 15px`；深色：window `#222226`、view `#1d1d20`、headerbar `#2e2e32`（shade 36%）、sidebar `#2e2e32`（border 36%）、card `rgb(255 255 255 / 8%)`（shade 36%）、popover/dialog `#36363a`、active toggle `rgb(255 255 255 / 20%)`。样式类：`.card`、`.boxed-list`、`.navigation-sidebar`（选中用中性色而非强调色）、`.title-1..4`、`.heading`、`.body`（140% 行高）、`.caption/.caption-heading`（82%）、`.dimmed`、`.linked`、`.toolbar`（按钮自动变 flat）、`.pill/.circular/.suggested-action/.destructive-action`。Appearance 文档：默认跟随系统、per-app 三选项（System/Light/Dark）对应 `PREFER_LIGHT/FORCE_LIGHT/FORCE_DARK`。 |
| libadwaita 源码（GNOME/libadwaita 的 GitHub 镜像，`src/stylesheet/**`） | https://github.com/GNOME/libadwaita | 源码阅读（未截图） | 实测数值：`_common.scss` 按钮圆角 9px、卡片 12px、菜单 9px、popover 15px、对话框 15px、`--window-radius: 15px`，`$ease-out-quad: cubic-bezier(.25,.46,.45,.94)`，按钮/焦点过渡 200ms；`_header-bar.scss` headerbar `min-height: 47px`、内边距 `6px 7px 7px`、按钮组间距 6px；`_lists.scss` 行 `padding: 8px 12px; min-height: 32px`（合计 50px）、`.boxed-list` 用卡片背景和 `--card-shade-color` 分隔；`_sidebars.scss` navigation-sidebar 行 `border-radius 9px; min-height 36px; padding 0 8px; margin 0 6px 2px`；`_colors.scss` hover `currentColor 7%`、selected `10%`、active `16%`、trough `15%`、card 阴影 `0 0 0 1px rgb(0 0 6/3%), 0 1px 3px 1px rgb(0 0 6/7%), 0 2px 6px 2px rgb(0 0 6/3%)`；`_switch.scss` 轨道圆角 14px、padding 3px、滑块 20×20、开启用 accent-bg；`_misc.scss` toast 背景 `#505053`、白字、`border-radius: 150px`、`margin: 12px / 24px`；`_labels.scss` 字号 181% / 136% / 118% / 82%，title-1/2 用 800，title-3/4 用 700。 |
| GNOME HIG | https://developer.gnome.org/hig/ ；`guidelines/typography.html`、`guidelines/ui-styling.html`、`guidelines/adaptive.html`、`patterns/containers/header-bars.html`、`patterns/containers/boxed-lists.html`、`patterns/controls/switches.html`、`patterns/feedback/toasts.html`、`patterns/nav/sidebars.html`、`patterns/nav/search.html`、`reference/palette.html` | `refs/ref-hig.png`（浅色）、`refs/ref-hig-dark.png`（站点真实深色：`rgb(19, 20, 22)`） | Typography：GNOME 默认字体是 **Adwaita Sans**，Inter 的定制变体；少用字号/字重、避免斜体与全大写。UI Styling：默认浅色、可跟随系统、也可以提供 light/dark/system 三选项。Header bars：左/中/右三点对齐，按钮尽量无边框（flat），控件要少，需要 tooltip。Boxed lists：每行最多一个（最多两个）控件，有控件时点击行背景触发控件。Switches：标签用名词 + 标题大小写，开关状态用背景色表示。Toasts：短标题、最多一个按钮、位置在窗口底部居中、可关闭。Search：搜索条从 headerbar 下方滑出，可用输入即搜 / Ctrl+F / 搜索按钮打开。Adaptive：从最窄尺寸开始设计；侧栏在窄宽度折叠。Palette：GNOME 色板（Blue 3 `#3584e4`、Purple 3 `#9141ac`、Green 4 `#2ec27e` 等）。 |
| apps.gnome.org 首页 | https://apps.gnome.org/ | —（与上面两个应用页同一站点，一并核对） | 站点用 Inter（`static.gnome.org/fonts/InterVariable.woff2`），浅/深两套配色各自有独立 CSS 变量；仅作站点字体与整体语言旁证，未复用其内容。 |

复用到页面的具体规则：headerbar 47px / 居中标题+副标题 / 左右 6px 间距 / 34px flat 圆形按钮；
侧边栏 216px、`#ebebed`、行 36px + 9px 圆角 + `currentColor` 7%/10%/16% 的 hover/选中/按下；
内容画布 `#fafafb`、卡片与盒式列表 `#ffffff` + 12px 圆角 + 三层卡片阴影 + `--card-shade` 分隔线；
行 50px（9px 上下 + 12px 左右内边距）；开关 46×26px、白色 20px 滑块、开启用强调色；toast 底部居中
`#505053` 深色胶囊 + 白字 + 可选单按钮；对话框/菜单 15px 圆角 + popover 阴影；强调色只给主按钮、
开关、焦点环、进度条；标题 25.3px/800（14px × 181%），caption 11.5px（× 82%），正文 14px。
深色配色不是反转，而是 libadwaita 文档给出的深色角色值（见上表）。

## 主题（契约 2026-12-24）

- **契约**：`<html data-theme="light|dark">` 是唯一真源；`<head>` 内联脚本在首屏前解析
  `localStorage["atlas-theme:adwaita"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`；CSS 用
  `html[data-theme="dark"]` 选择深色块，没有裸的 `prefers-color-scheme` 媒体查询。
  headerbar 里有一个可见的 `[data-theme-toggle]` 按钮（浅色显示月亮、深色显示太阳，
  `aria-label` 在 `Switch to dark appearance` / `Switch to light appearance` 间更新，`aria-pressed`
  跟随主题）；点击翻转并写入 localStorage，刷新后保持。Preferences → Style 的三段控件
  （System / Light / Dark）驱动同一状态：Light/Dark 写 localStorage，System 移除键并跟随系统
  （`matchMedia` 监听在 System 模式下实时切换）。`meta[name="theme-color"]` 由计算后的
  `--headerbar-bg` 更新。
- **一套 token，两块配色**：所有颜色角色只在 `:root` 和 `html[data-theme="dark"]` 两个块中定义
  （`--window-bg/-fg`、`--view-bg`、`--headerbar-bg/-shade`、`--sidebar-bg/-border`、`--card-bg/-fg/-shade`、
  `--popover-bg`、`--dialog-bg`、`--text`、`--muted`、`--border-color`、`--btn-*`、`--trough`、`--knob`、
  `--input-bg`、`--accent-bg/-fg/-color`、`--focus-ring`、`--destructive-*`、`--success-*`、`--warning-*`、
  `--error-*`、`--toast-*`、`--scrim`、`--wallpaper`、`--shadow-card/-popover/-window/-toast`），组件规则
  只引用这些变量，没有按主题复制的组件规则，也没有在组件规则里写 hex。
- **adwavecss 的 token 处理**：adwavecss 0.5.1 把主题 token 放在 `.light-theme` / `.dark-theme` 两个
  类上（并带 `.light-theme * { color: var(--clr-text) }` 这样的全局规则），不是在 `:root`。页面
  没有使用这两个类，而是把它的 `--clr-*`（`--clr-bg-1..6`、`--clr-text`、`--clr-btn*`、`--clr-list-elem*`、
  `--clr-focus`、`--clr-spinner-*`、`--adw-accent*`、`--adw-danger*` 等）在两块配色里映射到上面的
  Adwaita 角色（例如 `--clr-bg-4: var(--card-bg)`、`--clr-btn: var(--btn-bg)`、`--adw-accent: var(--accent-bg)`），
  并把 `--border-radius` 设为 9px。这样 `data-theme` 仍是唯一真源，库的组件全部解析到 Adwaita 角色值。
- **实测计算值**（headless Chromium，`file://`）：浅色 body `rgb(250, 250, 251)`、headerbar
  `rgb(255, 255, 255)`、sidebar `rgb(235, 235, 237)`、card `rgb(255, 255, 255)`、盒式列表行
  `rgb(255, 255, 255)`、主按钮与开启的开关 `rgb(53, 132, 228)`；深色 body `rgb(34, 34, 38)`、
  headerbar `rgb(46, 46, 50)`、card 与列表行 `rgba(255, 255, 255, 0.08)`；紫色强调色
  `rgb(145, 65, 172)`（主按钮与开关同步变化）。组件尺寸：卡片圆角 12px、按钮圆角 9px、侧栏行高
  36px、开关 46×26px、headerbar 47px、页面标题 25.3px / 800、body 14px；Inter 已加载
  （`document.fonts.check('14px Inter')` → true）。
- **各主题核对用的参考**：浅色 → Text Editor / Files 应用页（应用截图）、libadwaita docs 浅色截图、
  HIG 浅色截图、libadwaita CSS 变量表的 Light 列；深色 → 同一批页面的真实深色截图
  （`ref-apps-gnome-text-editor-dark.png`、`ref-libadwaita-docs-dark.png`、`ref-hig-dark.png`）与
  libadwaita CSS 变量表的 Dark 列。`preview.png` / `preview-light.png`（1440×900 浅色主主题）、
  `preview-dark.png`（1440×900 深色）、`preview-390.png`（390×844 浅色）。

## 库（全部 vendored，页面零网络请求）

| 库 | 版本 / 来源 | 许可 | 本地路径 | 用法 |
| --- | --- | --- | --- | --- |
| adwavecss（ADWaveCSS） | 0.5.1；https://github.com/ncpa0/ADWaveCSS ；npm `adwavecss@0.5.1`；`https://cdn.jsdelivr.net/npm/adwavecss@0.5.1/dist/styles.css`（2026-12-24 取到，上游文件 41943 字节；本地 `vendor/adwavecss.css` 删除远程 `@import` 行后 41680 字节，sha256 前 16 位 `d8d2b301987e0267`） | MIT（`vendor/LICENSE-ADWaveCSS.txt`） | `vendor/adwavecss.css` | 实际使用的类：`.btn`（`primary` / `flat` / `circular` / `danger` / `pill` / `toggled`）、`.switch` + `.switch-knob` + `.active`、`.list` + `.list-element` + `.activable`、`.card`、`.nav-sidebar` + `.nav-sidebar-btn` + `.active`、`.box`、`.separator`、`.input`、`.linked`、`.selector` + `.selected-option` + `.down-button` + `.options-list` + `.option`、`.dialog` + `.dialog-header` + `.dialog-title` + `.dialog-body`、`.spinner` + `.inner-circle`。 |
| Adwaita 图标主题 | GNOME/adwaita-icon-theme `master`（2026-12-24 取）；https://github.com/GNOME/adwaita-icon-theme | LGPL-3.0-or-later 或 CC-BY-SA-3.0（`vendor/LICENSE-Adwaita-icon-theme.txt`，署名 GNOME Project） | `vendor/adwaita-icons/*.svg`（56 个 symbolic SVG，原文件未改） | 页面内联 33 个（32 个静态引用 + 主题按钮在深色下用 `i-sun`）：图标以内联 `<symbol id="i-…">` 雪碧图放在 `index.html` 顶部（`<use href="#i-…">`），`fill="currentColor"` 跟随主题与 `.row-icon` 的 muted 色。原因：`file://` 下 CSS `mask-image: url(./vendor/…)` 会被 Chromium CORS 拦截（实测控制台报 `Cross origin requests are only supported for protocol schemes: … data, http, https`），`<img>` 又无法跟随 `currentColor`，所以保留原 SVG 文件并把它们转成同文档雪碧图。 |
| Inter | @fontsource/inter 5.0.16，`inter-latin-{400,500,600,700,800}-normal.woff2`；https://fontsource.org/fonts/inter | SIL OFL 1.1（`vendor/fonts/OFL.txt`） | `vendor/fonts/` | HIG 说明 GNOME 默认字体 Adwaita Sans 是 Inter 的定制变体，因此用 Inter 作为离线替身与字体栈首位（`--font`）。Adwaita Sans 本身没有可 curl 的独立 Web 分发，故未单独 vendor。 |

**对 adwavecss 的补充与改写（`index.html` 中列在库之后，同特异性覆盖）：**

- 从 vendored `adwavecss.css` 中删除了第 2 行远程 `@import url("https://fonts.googleapis.com/…")`
  （否则 `file://` 打开时会产生网络请求）；这是唯一改动，记录在此。
- 库没有的 libadwaita 组件/行为是手写并用同一套 token 的：headerbar 与窗口按钮、圆角浮动窗口、
  侧边栏分组标题与底部状态区、盒式列表的分组分隔（库的 `.list` 有双边框，改为单条 `--card-shade` 分隔线）、
  三段切换控件（`.seg` 基于库的 `.linked` + `.btn` 改写为 Adwaita toggle 样式）、popover 菜单、
  底部居中 toast、空状态页、详情页、搜索条。
- 库的 `.btn` 字体是 `"Ubuntu"`、`.switch` 尺寸是 1.7em/3.4em、`.btn.circular` 是 2.5em、`.card`/`.list`
  的阴影是固定的灰色 `rgb(134,134,134)`、`.btn.primary:hover` 的 95% accent + white 对比不足；
  这些被改成 Inter 继承、46×26px 开关、34px 圆形按钮、Adwaita 卡片阴影与 90% accent 的 hover/active。
- 侧栏底色：为了让 `.sidebar` 自己有 `--sidebar-bg`，把库的 `.box.nav-sidebar` 放在 `.sidebar`
  内部（库文档自己的示例就是 `.box.nav-sidebar`），内层容器背景透明。
- `.selector` 的选项列表改成 popover 外观（`--popover-bg` + popover 阴影 + 9px 圆角）。

## 页面结构（`index.html`，无构建步骤）

- **桌面背景 + 圆角窗口**：`#desktop` 用两套 `--wallpaper` 渐变模拟桌面；`.window` 1180×792
  （`min(1180px,100%)` × `min(792px,100vh-68px)`），15px 圆角 + 窗口阴影；窗口按钮可最大化
  （`.maximized` 铺满视口）、最小化/关闭（隐藏窗口 + 桌面上的 Reopen/Restore 按钮）。
- **headerbar**（47px，白/`#2e2e32`）：左 = 返回（详情页出现）+ 窄屏抽屉按钮；中 = `Ginkgo` 粗体标题 +
  当前视图副标题；右 = 主题按钮 `[data-theme-toggle]`、搜索按钮、主菜单按钮、最小化/最大化/关闭
  三个圆形窗口按钮（≤860px 只留关闭）。
- **搜索条**：点击搜索按钮从 headerbar 下方滑下（`search-in` 动画），`input.input` 输入即过滤当前
  可过滤视图（Notes/Files/Devices），显示 `Search “q” · N results`，无结果显示空状态页（Adwaita
  status-page 比例 64px 图标 + title-2 + caption）；Esc / Done / 清除按钮关闭并恢复列表；Ctrl+F 打开。
- **侧边栏**（216px，灰底，`nav-sidebar`）：Workspace 分组（Notes 5 / Files 6 / Devices 4）+ 分隔线 +
  Application 分组（Preferences、About Ginkgo）；行 36px、9px 圆角、图标 16px + 名称 + 右侧计数；
  底部状态区（本地存储 12.4 / 64 GB + 4px 进度条 + 同步状态）。≤860px 变成从左侧滑入的抽屉 +
  遮罩，选择后自动收起，Esc/遮罩可关。
- **视图**（hash 无关的 JS 切换，`showView`）：
  - Notes — 页标题 25.3px + 副标题；主按钮 `New note`；Sync overview 卡片（4 个统计 + Automatic
    sync 开关 + 立即同步按钮）；`All notes · N pinned` 分组标题 + 盒式列表 5 条（图标、标题、副标题、
    置顶开关、`go-next` 打开按钮）。
  - Files — `Import` 按钮 + 盒式列表 6 条（md/png/ogg/sh/otf/文件夹各自的 symbolic 图标），每行
    `Available offline` 开关。
  - Devices — 4 台设备（Workstation / Handset / Tablet / Backup drive，含在线状态），每行允许同步
    开关；下方 Backup 卡片（Nightly backup 开关、Backup location、`Back up now` 异步按钮 + `.spinner`）。
  - Preferences — Appearance（Style 三段：System/Light/Dark；Accent colour 的 `.selector`：Blue/Purple；
    Compact rows 开关）、Sync（Automatic sync、Only sync on Wi-Fi、Resolve conflicts 值行）、Storage
    （Local cache + `Clear cache`、Sync logs）。
  - Detail — 由任意行打开：图标块 + 标题 + 副标题卡片，3 行元数据盒式列表，`Move to Trash` /
    `Remove from collection` / `Forget this device` 危险按钮；headerbar 出现返回按钮、标题变为条目名。
- **菜单弹层**（`#menuPop`，15px 圆角 + popover 阴影）：New note（Ctrl+N）、Import file…、Preferences、
  Keyboard shortcuts、About Ginkgo；按钮下方右对齐定位，Esc/外部点击关闭。
- **About 对话框**（`<dialog class="dialog">`，15px 圆角）：自绘渐变应用标记 + 名称 + 版本 + 说明 +
  Build/Storage 元数据 + Close；`::backdrop` 用 `--scrim`，Esc/背景点击关闭。
- **主题按钮 / 偏好三段控制**：见上文契约。

## 交互（全部通过 Playwright/CDP 实测，2026-12-24）

侧栏切换 5 个视图 · 抽屉（390px 打开/选择后关闭）· 搜索过滤 + 空状态 + Esc/清除/Done · 主题按钮 ·
偏好三段（Dark → 写 localStorage；System → 删除键并回到系统主题）· 强调色 Blue/Purple ·
8 个开关（置顶、离线、允许同步 ×4、Automatic sync 双开关联动、Compact rows、Wi-Fi、Nightly backup）·
toast（4 秒自动消失 + 可选 Undo 按钮）· 菜单弹层 · About 对话框 · 详情页 + 返回 · 删除 + Undo 恢复 ·
New note（行插入 + 计数）· Import（插入 inspiration.md）· Back up now（spinner → toast）· 立即同步（图标
旋转 → toast）· Clear cache（toast）· 最大化/最小化/关闭/重新打开 · 键盘：Esc 逐层关闭、空格/回车切
开关、Ctrl+F 搜索、Ctrl+N 新建 · `aria-checked` / `aria-pressed` / `aria-expanded` 随状态更新。

## 验收（真实数字，headless Chromium，`file://`，无服务器）

- 溢出：1440 / 1280 / 1024 / 768 / 390 五档下 `document.documentElement.scrollWidth === window.innerWidth`
  （1440→1440、1280→1280、1024→1024、768→768、390→390），0 个控制台错误 / pageerror，0 个非
  `file:`/`data:` 请求；`document.fonts.check('14px Inter')` 为 true。
- 主题契约：`prefers-color-scheme: dark` 新上下文 → `data-theme=dark`、body `rgb(34,34,38)`；浅色 →
  `light`、`rgb(250,250,251)`；点击 `[data-theme-toggle]` → `dark`，`localStorage["atlas-theme:adwaita"]`
  = `dark`，重载后仍为 `dark`，`aria-label` 变 `Switch to light appearance`；偏好 Dark → `dark`，
  System → `data-theme` 回到 `light` 且 localStorage 为 `null`。
- 搜索：`lisbon` → Notes 仅 1 行可见、副标题 `Search “lisbon” · 1 result`、overview 卡片
  `display: none`；`zzz` → 0 行 + 空状态可见；Esc → 搜索条隐藏、7 行恢复为 5 行（含之前置顶操作）。
- 置顶：点击第 2 行开关 → `pinCount` 1→2、toast `Pinned “Trip list: Lisbon”`、`aria-checked=true`。
- 详情 / 删除 / Undo：Devices 首行 → 详情 3 行元数据 + `Forget this device`，返回后回到 Devices；
  Notes 第 3 行删除 → 计数 5→4、toast `Moved “Desktop colour notes” to Trash` + `Undo`；点 Undo →
  计数回到 5、行恢复、toast `Restored “Desktop colour notes”`。
- 菜单：`#menuPop` 打开（top 46px / right 129px 相对窗口），点击 Preferences 进入偏好视图。
- 强调色：`data-accent=purple` 后主按钮与开关计算值 `rgb(145, 65, 172)`，标签 `Purple`，toast
  `Accent colour set to Purple`。
- Compact rows：`#app.compact`，列表行 `min-height` 50px → 40px。Automatic sync：两处开关同步关闭，
  侧栏底部 `Automatic sync is off`。
- 新建 / 导入：New note → Notes 计数 6、首行 `Untitled note`；Import → Files 计数 7、首行
  `inspiration.md`（再次点击提示已在收藏中）。
- Back up now：按钮 1.1s 内显示 `.spinner` + `Backing up…`，随后 toast `Backup finished · written to
  the internal disk`；关闭窗口 → 窗口 `display: none`、`Reopen Ginkgo` 可见，点击后恢复 `flex`。
- 最大化：`#app.maximized` 后窗口 1440×900（与视口一致）。
- 移动端 390×844：抽屉按钮 `display: flex`，侧栏初始 left -306px，打开后 0 且遮罩可见，点 Files 后
  抽屉关闭、Files 视图显示、`scrollWidth 390`。
- `node /tmp/atlas-tools/verify.mjs adwaita` → `ok   adwaita`（`1/1 passed`：1440/1280/1024/768/390/360 无横向溢出、主题契约、必需文件齐备）。
- 截图：`preview.png`（= `preview-light.png`，1440×900 浅色）、`preview-dark.png`、`preview-390.png`；
  参考截图 7 张（apps.gnome.org 2 张 + 深色 1 张、libadwaita docs 浅/深、HIG 浅/深）；状态截图
  `refs/state-search.png`、`refs/state-toast.png`、`refs/state-preferences-dark.png`、`refs/state-menu.png`。

## 已知限制 / 未验证

- 没有运行 AGENTS.md 的「把 prompt 单独交给隔离的新 subagent」验证：当前会话是子代理，委派深度为 0，
  无法再开子代理。prompt 中的每个链接已逐一 `curl` 验证 200。
- 桌面背景用 CSS 渐变模拟（不是参考站的壁纸图）；「最小化」在网页里表现为隐藏窗口 + Restore 按钮，
  不是真实窗口管理；数据都来自页面内静态数据，刷新后不保留（主题与偏好中的主题选择除外，走
  localStorage；强调色不持久化）。
- adwavecss 0.5.1 没有 headerbar / window / toast / popover / 空状态 / 详情页组件，这些是手写并复用同一
  套 token（见上文「补充与改写」）；库自带的 `.light-theme` / `.dark-theme` 类没有使用，理由见上。
- Adwaita 的 `Adwaita Sans` / `Adwaita Mono` 没有独立的 Web 字体分发，改用 Inter 作替身；symbolic 图标
  是 Adwaita 图标主题的真实 SVG，但通过内联雪碧图而不是图标字体渲染。

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏（`--sidebar-w`，160px–40%，右侧保留 ≥420px）；≤860px 抽屉式导航时分隔条隐藏。持久化键 `atlas-split:adwaita`。
