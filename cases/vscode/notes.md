# vscode — VS Code 工作台 case（"Cinder Workbench"）

虚构的桌面 IDE 工作台：产品名 **Cinder Workbench**（工作区 `cinder-atlas`），文案、文件内容、问题列表、账户（cinder）与命令全部为虚构；不含任何参考产品的名称、Logo、文案或截图。主主题是 Dark Modern，另出 Light Modern。

## 参考检查（实际打开并截图，2026-12-24）

截图由 headless Chromium（CDP，1440×900）抓取到 `refs/`：

| 来源 | 查看日期 | 截图 | 实际观察 / 复用 |
| --- | --- | --- | --- |
| https://vscode.dev | 2026-12-24 | `refs/ref-vscode-dev.png` | 工作台实测尺寸（DOM `getBoundingClientRect`）：标题栏 35px、活动栏 44px、主侧栏 300px、编辑器 1084px、状态栏 28px、标签高 31px（本案例取 35px）、活动栏图标 24px、UI 字号 13px、状态栏 12px。配色：活动栏/侧栏 `#181818`、编辑器 `#1F1F1F`、强调色 `#0078D4`（"打开文件夹"按钮与链接）、正文 `#CCCCCC`、弱化文字 `#9D9D9D`。结构：左上角产品标、左侧活动栏、侧栏标题 + 折叠分组、标签页带关闭按钮、标题栏右侧布局控制图标、底部状态栏、欢迎页（本案例改为真实文件 + 编辑器）。页面语言随浏览器为中文，确认了菜单/状态栏的中文用语。 |
| https://vscode.dev/github/microsoft/vscode-codicons | 2026-12-24 | `refs/ref-vscode-dev-workspace.png` | 打开仓库工作区时弹出 GitHub 登录授权对话框，未能完成仓库加载。**仅记录为未加载成功的状态，不作为设计依据**（截图保留）。 |
| https://code.visualstudio.com/docs/getstarted/userinterface | 2026-12-24 | `refs/ref-vscode-docs-ui.png` | 文档原文：界面分六个主要区域（编辑器、主侧栏、辅助侧栏、状态栏、活动栏、底部面板）；活动栏在最左侧切换视图并显示变更数量等指示；面板默认放输出、调试信息、错误与警告、集成终端；`Ctrl+B` 切换主侧栏；编辑器顶部导航栏即面包屑（Breadcrumbs）；`Ctrl+Shift+P` 打开命令面板。复用：六区结构、面板默认的「问题/输出/终端」三视图与标题栏命令中心概念。该页版式（34px H1、营销页页头）属文档站而非工作台，未复用。 |
| https://code.visualstudio.com/api/ux-guidelines/overview | 2026-12-24 | `refs/ref-vscode-uxguidelines.png` | 文档原文：界面分 containers 与 items；活动栏项是 View Container，点击后在主侧栏渲染对应视图（资源管理器 → 文件夹/时间线/大纲）；面板一次显示一个视图（终端、问题、输出）；状态栏左侧是工作区级条目，右侧是当前文件级条目；命令面板位置固定；Quick Pick 列表。复用：侧栏视图标题大写 11px、资源管理器底部「大纲/时间线」两个折叠区、状态栏左右分组、命令面板的列表交互。 |
| https://raw.githubusercontent.com/microsoft/vscode/main/extensions/theme-defaults/themes/dark_modern.json （含 `dark_plus.json` / `dark_vs.json`） | 2026-12-24 | —（token 依据，非截图） | Dark Modern：`activityBar.background #181818`、`activityBar.border #2B2B2B`、`activityBar.foreground #D7D7D7`、`activityBar.inactiveForeground #868686`、`activityBar.activeBorder #0078D4`；`editor.background #1F1F1F`、`editor.foreground #CCCCCC`；`sideBar.background #181818`、`sideBar.border #2B2B2B`；`statusBar.background #181818`、`statusBar.border #2B2B2B`；`panel.background #181818`、`panel.border #2B2B2B`；`titleBar.activeBackground #181818`；`tab.activeBackground #1F1F1F`、`tab.activeForeground #FFFFFF`、`tab.activeBorderTop #0078D4`、`tab.inactiveBackground #181818`、`tab.inactiveForeground #9D9D9D`、`tab.border #2B2B2B`；`editorGroupHeader.tabsBackground #181818`；`input.background #313131`、`input.border #3C3C3C`、`input.placeholderForeground #989898`；`dropdown.background #313131`；`quickInput.background #222222`；`widget.border #313131`；`menu.background #1F1F1F`；`focusBorder #0078D4`；`button.background #0078D4`；`descriptionForeground #9D9D9D`；`errorForeground #F85149`；`terminal.foreground #CCCCCC`；`editorLineNumber.foreground #6E7681`、`editorLineNumber.activeForeground #CCCCCC`；`modernActivityBarItem.activeBackground #FFFFFF22`；语法色：注释 `#6A9955`、关键字 `#569CD6`、控制流 `#C586C0`、字符串 `#CE9178`、数字 `#B5CEA8`、函数 `#DCDCAA`、类型 `#4EC9B0`、变量 `#9CDCFE`、常量 `#4FC1FF`、标签 `#569CD6`、属性名 `#9CDCFE`、正则 `#D16969`、非法 `#F44747`。本案例的 `html[data-theme="dark"]` 变量块逐项取自这些值。 |
| https://raw.githubusercontent.com/microsoft/vscode/main/extensions/theme-defaults/themes/light_modern.json （含 `light_plus.json` / `light_vs.json`） | 2026-12-24 | —（token 依据，非截图） | Light Modern：`editor.background #FFFFFF`、`editor.foreground #3B3B3B`；`activityBar/sideBar/statusBar/panel/titleBar/tabs #F8F8F8`；各 `*.border #E5E5E5`；`tab.activeBackground #FFFFFF`、`tab.activeBorderTop #005FB8`、`tab.inactiveForeground #616161`、`tab.inactiveBackground #F8F8F8`；`activityBar.foreground #1F1F1F`、`activityBar.inactiveForeground #616161`、`activityBar.activeBorder #005FB8`；`input.background #FFFFFF`、`input.border #CECECE`；`button.background #005FB8`、`focusBorder #005FB8`；`list.hoverBackground #F2F2F2`、`list.activeSelectionBackground #E8E8E8`；`descriptionForeground #3B3B3B`；`quickInput.background #F8F8F8`；`editorLineNumber.activeForeground #171184`；语法色：注释 `#008000`、关键字 `#0000FF`、控制流 `#AF00DB`、字符串 `#A31515`、数字 `#098658`、函数 `#795E26`、类型 `#267F99`、变量 `#001080`、常量 `#0070C1`、标签 `#800000`、属性名 `#E50000`、正则 `#811F3F`。本案例的 `:root` 变量块取自这些值。 |

观察到的通用风格特征：扁平、无大阴影的中性色层级（编辑器 `#1F1F1F` 比外壳 `#181818` 略亮）；1px 发丝分隔线（`#2B2B2B` / `#E5E5E5`）代替卡片阴影；35px 标题栏/标签栏、44px 活动栏、22px 面包屑、28px 状态栏的紧凑尺寸；2px 小圆角控件（浮层 6–8px）；13px UI 字号、12px 状态栏、11px 大写分区标题（`letter-spacing: .04em`）；活动栏 24px 线性图标、选中项左侧 2px 强调色条；标签页仅激活项有一条顶部强调线；语法色只出现在编辑器和终端；唯一强调色 `#0078D4`（深）/`#005FB8`（浅）用于主按钮、选中行、焦点框、活动项；过渡短（120–180ms）；没有卡片和插画。

## 主题（both）

- **契约**：`<html data-theme="light|dark">` 是唯一真值；`<head>` 内联脚本在首屏前解析 `localStorage["atlas-theme:vscode"]`，否则取 `matchMedia('(prefers-color-scheme: dark)')`；标题栏右侧一个可见按钮带 `data-theme-toggle`、`aria-label`（`切换到浅色主题` / `切换到深色主题`）与 `title`，图标为 Codicons `color-mode`；点击翻转并持久化，刷新后保留（实测 `dark → light`、`stored=light`、reload 后仍为 light）。命令面板「首选项: 切换颜色主题」、菜单里的「查看 > 切换颜色主题」、状态栏主题名与终端 `theme light|dark` 都走同一函数。
- **两套调色板，一套结构**：所有颜色写在同一组 CSS 变量的两个块（`:root` 与 `html[data-theme="dark"]`）：`--bg`（编辑器）、`--surface`（标题栏/活动栏/侧栏/标签/面板/状态栏）、`--surface-raised`、`--widget`、`--input`、`--text`、`--text-strong`、`--muted`、`--faint`、`--accent`、`--accent-fg`、`--border`、`--border-strong`、`--hover`、`--hover-strong`、`--active`、`--selection`、`--line-active`、`--focus`、`--error/--warn/--ok/--info`、`--shadow`、`--shadow-strong`、`--scrollbar`、`--scrim`、`--activity-active-bg`、`--tab-bg`、`--tab-active-bg`、`--terminal-bg`、`--terminal-fg`、`--menu-bg`、`--toast-bg`、`--syn-*`（12 个语法角色）。组件规则只引用变量；已用脚本核对：去掉两个变量块与 `<script type="text/plain">` 数据块后，CSS 中不再出现任何 hex（`[]`）。
- **翻转的角色**：编辑器/外壳的中性层级（深色编辑器比外壳亮，浅色编辑器比外壳白）、文字与弱化文字、分隔线、输入与浮层、悬停/选中底色、滚动条、语法色；不翻转的是尺寸、层级关系、边框作用与强调色承担的角色（只换成各主题的蓝）。

## 使用的库与字体

- **CodeMirror 5.65.16**（MIT）
  - `vendor/codemirror/codemirror.min.js`（170,535 B）、`codemirror.min.css`（6,037 B）、`mode/javascript/javascript.min.js`（17,315 B）、`mode/xml/xml.min.js`（5,981 B）、`mode/css/css.min.js`（27,098 B）、`mode/markdown/markdown.min.js`（14,631 B）、`LICENSE`。
  - 来源：cdnjs 5.65.16（`https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/…`），与 npm `codemirror@5.65.16` 同一发布。
  - 为什么是 5 而不是 6：CodeMirror 6 只以 ESM 发布，裸 ESM `import` 在 `file://` 下会被 CORS 拦截；要用 6 必须先 `npx esbuild` 打成 IIFE 再 vendor。CodeMirror 5 提供 UMD 版，`<script src>` 即可离线运行，本案例因此选 5，并以普通 `<script>` 引入（无网络、无模块加载）。编辑器按文档 `CodeMirror.Doc(text, mode)` 建立 7 个文档并按标签 `swapDoc`，模式为 `text/typescript`、`application/json`、`text/css`、`markdown`。
  - 主题：不引用任何内置 CodeMirror 主题，全部语法 token 通过 `.cm-s-default .cm-*` 规则映射到上文的 `--syn-*` 变量，随主题块切换。
- **@vscode/codicons 0.0.46-63**（图标 CC-BY-4.0，代码 MIT）
  - `vendor/codicons/codicon.css`（40,144 B）、`codicon.ttf`（158,344 B）、`LICENSE`（CC-BY-4.0）、`LICENSE-CODE`（MIT）。
  - 来源：npm registry tarball `https://registry.npmjs.org/@vscode/codicons/-/codicons-0.0.46-63.tgz`。页面中所有图标（活动栏、文件树、标签页、面板、状态栏、菜单、命令面板、扩展列表）都是 `<i class="codicon codicon-…">`；共 45 个 codicon 名称，已核对全部存在于 `codicon.csv`（缺失 0 个）。
- **字体**：不 vendor 字体。界面用系统 UI 栈（`system-ui, -apple-system, "Segoe UI Variable Text", "Segoe UI", "Noto Sans", "PingFang SC", "Microsoft YaHei", Ubuntu, Cantarell, sans-serif`），代码用系统等宽栈（`ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace`）——与 VS Code 在 Windows/Linux 上使用系统字体的做法一致，也避免为一个编辑器皮肤额外下载字体。2026-12-24 在 Chromium 实测：标题/正文 13px、状态栏 12px、编辑器 13px，Codicons 字体 `document.fonts.check('16px codicon') === true`。
- 其余（标题栏菜单、文件树、标签页、面包屑、命令面板、终端输入、状态栏、toast、主题切换）为手写原生 JS + CSS 变量，**没有**使用 React/Vue、Tailwind、Monaco 或任何组件库。
- 运行时零网络请求：`file://` 加载全部本地文件；CDP `Network.enable` 抓取所有宽度下的请求，`http(s)` 请求数为 0；控制台错误 0。

## 页面结构（`index.html`，无构建步骤）

- **head**：主题内联脚本（key 见上）→ 两个 vendored 样式表（CodeMirror、Codicons）→ 全部页面 CSS（两个变量块 + 只引用变量的组件规则）→ 5 个 CodeMirror 脚本 → 7 段 `<script type="text/plain" data-path … data-mode …>` 文件源 → 主脚本。
- **标题栏（35px）**：`C` 应用标、8 个可展开菜单（文件 / 编辑 / 选择 / 查看 / 转到 / 运行 / 终端 / 帮助，共 22 个可用菜单项（另有 4 条分隔线））、命令中心（点击开命令面板）、3 个布局图标（侧栏、面板、辅助侧栏装饰）、主题切换、装饰性窗口控制（最小化 / 最大化 / 关闭，关闭悬停为危险红）。≤1100px 隐藏菜单条并显示汉堡按钮（打开命令面板），≤980px 再隐藏布局与窗口控制，≤720px 改为 flex 标题栏。
- **活动栏（44px）**：资源管理器、搜索、源代码管理（带未提交数徽标）、运行和调试、扩展；底部账户、管理；激活项左侧 2px 强调线 + 激活底色；点当前视图图标折叠/展开侧栏。≤720px 变为底部 48px 横向条。
- **侧栏（300px，≤980px 240px）**：五个视图，一次显示一个。
  - 资源管理器：`CINDER-ATLAS` 根（可折叠）、`src/`（main.ts、theme.ts、palette.ts）、`styles/`（workbench.css）、`docs/`（guide.md）、`package.json`、`README.md`；22px 行高、按层级缩进、文件夹展开状态、选中文件高亮、`大纲`/`时间线` 两个折叠区标题（装饰）。
  - 搜索：输入框 + `Aa`/`.*` 开关、跨 7 个文件的结果分组（文件计数、行号、命中高亮 `<mark>`、点击跳到文件与行），无结果状态。
  - 源代码管理：仓库/分支、提交消息框（Ctrl+Enter 或按钮）、更改列表（2 个 `M` 文件）与提交后清空。
  - 运行和调试：两个配置、主按钮启动「调试会话」写入输出面板；断点/监视空态。
  - 扩展：3 个虚构扩展行（Markdown 预览 / 主题包 / 语法着色），按钮在「已启用 / 安装」间切换。
  - 窄屏下侧栏为左侧抽屉（≥320px 宽或 86vw），带遮罩与右上角关闭按钮；点文件后自动收起。
- **编辑器区**：标签栏（图标、截断文件名、脏标记圆点与关闭按钮，激活标签顶部 1px 强调线；窄屏横向滚动）、面包屑（`src > main.ts`）、CodeMirror 编辑区（行号、活动行背景、选区、括号匹配、Tab=2 空格、不折行）、空状态（全部关闭后显示 `Cinder Workbench` 水印与 3 条快捷键）。
- **底部面板（200px）**：标题 tabs 问题 / 输出 / 终端（活动 tab 下划线、清除与关闭按钮）；问题 2 条警告（点击跳到文件行并收起面板）；输出 4 条起始构建日志 + 运行任务/提交时追加；终端为模拟 shell（提示符 `cinder@studio:~/cinder-atlas$`，5 行预置历史），支持 12 个命令：`help`、`ls`、`pwd`、`cat <file>`、`open <file>`、`npm run verify`、`npm test`、`git status`、`git log --oneline`、`git commit -m "…"`、`theme dark|light`、`clear` 与未知命令报错。≤720px 面板为 40vh 底部区域，默认关闭。
- **状态栏（28px / 窄屏 26px）**：左：远程图标、分支 `main`、同步（旋转反馈）、问题计数 `0 / 2`（点击开问题面板）；右：行/列、空格: 2、UTF-8、LF、语言模式、主题名、通知铃；≤720px 只保留行/列、语言、主题与通知。
- **命令面板**：顶部居中（窄屏顶部 10px），宽 600px（`max-width: calc(100vw - 20px)`），输入框 `>` 前缀只列 19 条命令，否则 7 个文件 + 19 条命令；子串多词匹配、鼠标悬停与 ↑↓ 选择、Enter 执行、Esc 关闭、点击遮罩关闭；含主题切换、视图切换、保存、新建文件、运行构建、开始调试、提交等。
- **快捷键**：`Ctrl/Cmd+Shift+P`、`F1`（命令面板）、`Ctrl/Cmd+P`（文件）、`Ctrl/Cmd+B`（侧栏）、`Ctrl/Cmd+J`（面板）、`Ctrl/Cmd+``（终端）、`Ctrl/Cmd+S`（保存）、`Ctrl/Cmd+Shift+E/F/M`（资源管理器/搜索/问题）；Esc 关闭浮层、菜单与抽屉。
- **Toast**：右下角（窄屏右上），3.2s 自动消失；用于主题切换、保存、提交、运行、扩展启用等反馈。
- **文件内容**：`README.md`（Markdown）、`package.json`（JSON）、`docs/guide.md`（Markdown）、`styles/workbench.css`（CSS）、`src/main.ts`、`src/theme.ts`、`src/palette.ts`（TypeScript），全部是虚构示例代码。

## 验收结果（headless Chromium 159，`file://`，CDP 实测）

- **横向溢出**：同时以 `document.documentElement.scrollWidth <= clientWidth` 与 `document.body.scrollWidth` 检查：1440→1440/1440；1280→1280/1280；1024→1024/1024；768→768/768；390→390/390；360→360/360（各宽度均从新导航加载，深色主题）。CodeMirror 的长行只在自己的滚动容器内横向滚动，不影响页面。
- **控制台 / 网络**：上述每个宽度下 `Runtime.exceptionThrown` 与 `Log.entryAdded(error)` 均为 0；`Network.requestWillBeSent` 中 `http(s)` 请求 0 个。Codicons 字体加载成功（`document.fonts.check('16px codicon') === true`）。
- **布局尺寸（1440×900，DOM 实测）**：标题栏 35px、活动栏 44px、侧栏 300px、状态栏 28px、标签栏 35px、面包屑 22px、面板 200px、面板标题栏 35px、编辑器 13px、UI 13px；命令中心 473px 宽、水平中心 723px（视口中心 720px）。390×844：标题栏 35、活动栏 48（横向 390px）、状态栏 26、侧栏抽屉 320 宽、面板默认关闭。
- **主题契约**：`prefers-color-scheme: light` → `data-theme=light`，编辑器 `rgb(255,255,255)`、侧栏 `rgb(248,248,248)`、按钮 `aria-label=切换到深色主题`；`prefers-color-scheme: dark` → `data-theme=dark`，编辑器 `rgb(31,31,31)`、侧栏 `rgb(24,24,24)`、`aria-label=切换到浅色主题`；点击切换后 `localStorage["atlas-theme:vscode"]=light`，刷新后仍为 light/label 正确；删除存储后跟随系统。
- **交互自测（脚本真实点击/输入，全部通过，无异常）**：文件树打开 `theme.ts`（标签激活、语言 TypeScript、面包屑 `src > theme.ts`、`.cm-keyword` 已生成）；编辑后激活标签出现脏圆点；命令面板输入「保存」只剩 1 条、Enter 保存并 toast「已保存 src/theme.ts」、脏标记消失；终端 `help` 追加 13 行、`npm run verify` 追加 4 行（2 行 `term-ok`）并把输出日志从 4 条增到 7 条；问题面板 2 行、计数 2、状态栏 `0/2`；点击问题跳转 `main.ts` 第 21 行（cursor.line 20）并收起面板；面板按钮折叠/展开、侧栏按钮折叠到 0px 再恢复 300px；搜索 `theme` 得 4 个文件 14 处命中；提交「整理工作台」后徽标隐藏、计数 0、toast「已提交 2 个文件到 main」；运行按钮打开输出面板并新增 3 条日志（总计 11 条）；扩展 3 行；查看菜单展开 5 项；`Ctrl+Shift+P` 打开面板、`Esc` 关闭；面板内 ↓↓ 后选中索引 2；`Ctrl+B` 折叠侧栏、`Ctrl+J` 切换面板；折叠 `src` 后只剩 4 个文件行；终端 `theme light` 切换并写入存储；关闭 `guide.md` 标签后剩 main.ts/theme.ts；关闭全部标签后水印显示（tabs 0）、`文件 > 新建文本文件` 得到 `untitled-1.ts` 并恢复编辑器；`Ctrl+P` + 输入 `palette` 命中 `src/palette.ts` 并打开。
- **命令面板命令数**：19；文件条目 7；`>` 前缀时 19 条命令，首条为「首选项: 切换颜色主题」。
- **代码静态检查**：去掉 `<script type="text/plain">` 数据块、`<link rel="icon">` 与两个变量块后，CSS 中 hex 数为 0；所用 45 个 `codicon-*` 名称全部在 `codicon.csv` 中存在；`index.html` 无任何外部 URL 引用（`src`/`href` 只有 `./vendor/…` 与 data URI 图标）。
- **Prompt 链接**：`https://github.com/codemirror/codemirror5`、`https://github.com/microsoft/vscode-codicons`、`https://github.com/microsoft/vscode/tree/main/extensions/theme-defaults/themes` 及参考站 4 个 URL 逐一 `curl -L` 均返回 200（2026-12-24）。

## 已知限制

- 终端、输出、问题、扩展、提交、调试都是本地模拟（不执行真实命令、不连网）；文件内容只保存在内存中，刷新后回到初始状态（仅主题选择写入 `localStorage`）。
- 没有实现小地图、折叠、多光标、行内诊断等 VS Code 的编辑器高级功能——主题与工作台风格是重点。
- 标题栏菜单与窗口按钮按需求是工作台装饰，但菜单项接了真实动作；窗口控制按钮不执行窗口操作。
- `preview.png` / `preview-dark.png`（深色，主主题）内容相同；`preview-light.png` 为同一屏幕的浅色状态；`refs/state-*.png` 为交互状态：命令面板、终端、搜索、问题、浅色 Markdown、移动导航抽屉。
- 参考站 `vscode.dev` 是真实网页的只读截图，页面中不嵌入任何其截图或品牌资源；本案例的 favicon 是自绘的 `C` 字 data URI SVG。
- 移动端在 320–360px 宽度下侧栏抽屉宽度为 `min(86vw, 320px)`，实测 360px 时 310px 宽且无横向溢出。

## 可调分栏（2026-12-25）

桌面分栏可调：侧边栏宽度（`--w-sidebar`，160px–45%，右侧保留 ≥420px）与底部面板高度（`--h-panel`，110px–55%，编辑器保留 ≥140px）。配色、键盘、双击复位与持久化 `atlas-split:vscode` 规范见 AGENTS.md「Resizable split panes」；≤720px 布局与侧栏折叠时分隔条隐藏。
