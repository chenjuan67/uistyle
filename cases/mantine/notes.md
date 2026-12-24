# mantine — Mantine 通用工作台壳（Rivet 工作台）

虚构产品：**Rivet 工作台**（利维特团队）。一个中性、不指向任何具体产品的桌面工作台壳：顶部应用栏、可折叠左侧导航、KPI + 表格 + 活动面板的主区、底部状态栏。界面全部使用真实的 Mantine 9.9.2 React 组件，应用名、数据与文案均为虚构。主主题为浅色，同时提供深色主题。

## 参考站点（实际查看，2026-12-24）

截图均为 1440×900 headless Chromium 实拍：

| URL | 截图 | 实际观察 / 复用 |
| --- | --- | --- |
| https://mantine.dev/ （200） | `refs/ref-mantine.png` | 首页为白色画布；Mantine 蓝 `#228BE6` 只出现在主按钮与链接上；按钮/输入 8px 圆角、1px `#DEE2E6` 发丝边框；顶栏高约 60px，含 Logo、导航链接、搜索框（带 `Ctrl+K` 提示）、图标按钮和主题切换；文字以系统无衬线栈、12–15px 紧凑层级为主；卡片投影极浅。 |
| https://mantine.dev/core/app-shell/ （200） | `refs/ref-mantine-app-shell.png` | 文档站点自身就是 AppShell：约 220px 左侧导航（`NavLink` 选中态为浅蓝底 `#E7F5FF` 级 + 蓝字）、顶栏 + 二级标签、主区标题 + 描述 + 操作按钮、右侧目录；暗色切换按钮位于顶栏右侧。复用其 header / navbar / main 的区域划分、导航项圆角与选中逻辑。 |
| https://mantine.dev/core/table/ （200） | `refs/ref-mantine-table.png` | 滚动到 Table 示例：表头加粗、行间 1px 发丝分隔、无竖线、无斑马纹（默认）、单元格垂直留白紧凑（约 7px），外框是 1px 圆角卡片；右侧同一套文档壳。复用其表格视觉语言与“表格放进卡片”的承载方式。 |
| https://mantine.dev/core/modal/ （200） | `refs/ref-mantine-modal.png` | 点击 “Open modal” 后：居中对话框、约 8px 圆角、柔和阴影、半透明深色遮罩（约 70% 黑）；输入框 8px 圆角、聚焦时蓝色 1px 描边、标签 600 字重；主按钮蓝底白字 8px 圆角，次按钮白底灰边。复用 Modal 的半径/阴影/焦点描边以及 Drawer、Popover 的同源浮层语言。 |

### 从实际页面读到的 Mantine token（2026-12-24，CDP 读取文档站计算值）

- `--mantine-primary-color-filled: #228be6`；`--mantine-radius-default: .5rem`（8px）；`--mantine-radius-sm: .25rem`（4px）；`--mantine-spacing-sm: .75rem`；`--mantine-spacing-md: 1rem`；`--mantine-font-size-md: 1rem`；`--mantine-line-height: 1.55`；`--mantine-color-gray-3: #dee2e6`；文档正文 `font-family` 为 `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial` 系统栈，文档 H1 44px。
- 暗色 token 取自随包发布的 `@mantine/core/styles.css` 的 `:root[data-mantine-color-scheme='dark']` 块：`dark-7 #242424`（body）、`dark-6 #2e2e2e`、`dark-4 #424242`（边框）、`dark-0 #c9c9c9`（文字）；`--mantine-color-body` 在暗色下等于 `dark-7`。把 mock 的 `prefers-color-scheme` 模拟为 dark 重新加载文档页时站点仍保持 `data-mantine-color-scheme="light"`（站点自身持久化了浅色），因此**没有拿到文档站的暗色截图**；暗色依据来自包内 CSS 与本案页面在浏览器中的计算值（见下），不把未获得的截图当作依据。
- 复用：Mantine 的 AppShell 区域模型、NavLink 选中浅蓝底、SegmentedControl、Table、Badge（light 变体）、Drawer / Modal / Popover / Menu 的浮层半径与阴影、ActionIcon 的 hover 底、Progress 的圆角条、8px 控件半径与 4px 小圆角、1px `#E9ECEF` / `#DEE2E6` 发丝边框、12/13/14/24px 字阶与 8/12/16px 间距、`#228BE6` 单一强调色。未复用任何 Mantine 品牌名、Logo、文案或首页插画；页面内的产品与数据全部虚构。

## 库（真实使用，全部本地 vendor，离线运行）

| 包 | 版本 | License | 本地路径 / 用途 |
| --- | --- | --- | --- |
| @mantine/core | 9.9.2 | MIT | `vendor/app.js` + `vendor/app.css`（含 `styles.css`）— AppShell、NavLink、Table、Badge、SegmentedControl、Drawer、Modal、Popover、Menu、ActionIcon、Checkbox、Switch、Select、TextInput、Textarea、Avatar、Indicator、Progress、Tooltip、Kbd、Burger、Button 等；`MantineProvider forceColorScheme` + `theme` |
| @mantine/hooks | 9.9.2 | MIT | `vendor/app.js`（core 的 peer 依赖） |
| react | 19.3.1 | MIT | `vendor/app.js` |
| react-dom | 19.3.1 | MIT | `vendor/app.js`（含 `scheduler` 0.28.0，MIT） |
| lucide-react | 1.96.0 | ISC | `vendor/app.js` — 全部图标（Search/Bell/Moon/Sun/PanelLeftClose/LayoutDashboard/Ticket/Boxes/Users/BarChart3/Activity/Settings 等），无手写 SVG |
| @fontsource-variable/inter | 5.3.2 | OFL-1.1 | `vendor/fonts/inter-latin-wght-normal.woff2`（48,368 B），`@font-face` 在 `vendor/app.css` |
| clsx | 2.1.1 | MIT | `vendor/app.js`（Mantine 依赖） |
| @floating-ui/react | 0.27.20 | MIT | `vendor/app.js`（Mantine 依赖，含 @floating-ui/core 1.8.1 / dom 1.8.1 / react-dom 2.1.10 / utils 0.2.13） |
| react-number-format | 5.4.5 | MIT | `vendor/app.js`（Mantine 依赖） |
| react-remove-scroll | 2.7.2 | MIT | `vendor/app.js`（Mantine 依赖，含 react-remove-scroll-bar、react-style-singleton、use-callback-ref、use-sidecar、aria-hidden、tslib、get-nonce 等） |
| esbuild | 0.25.12 | MIT | 仅构建工具，不随页面发布 |

License 文本存放在 `vendor/licenses/`（`LICENSE-mantine-core.txt`、`LICENSE-mantine-hooks.txt`、`LICENSE-react.txt`、`LICENSE-react-dom.txt`、`LICENSE-scheduler.txt`、`LICENSE-lucide-react.txt`、`LICENSE-inter.txt`、`LICENSE-clsx.txt`、`LICENSE-floating-ui-react.txt`、`LICENSE-react-number-format.txt`、`LICENSE-react-remove-scroll.txt`）。

### 构建命令（esbuild，单文件 IIFE）

```bash
mkdir -p /tmp/mantine-build/src && cd /tmp/mantine-build
npm init -y
npm install --no-audit --no-fund react@19.3.1 react-dom@19.3.1 \
  @mantine/core@9.9.2 @mantine/hooks@9.9.2 lucide-react@1.96.0 \
  @fontsource-variable/inter@5.3.2 esbuild@0.25.12
# src/main.jsx 先 import '@mantine/core/styles.css'，再 import './app.css'；src/fonts/ 放 Inter woff2
npx esbuild src/main.jsx --bundle --minify --format=iife --target=es2020 \
  --outfile=/home/nite/dev/ui-style-atlas/cases/mantine/vendor/app.js \
  --loader:.woff2=file --asset-names=fonts/[name] --log-level=warning
```

- 产物：`vendor/app.js`（622,541 B，sha256 `8a007a1f4be9a06de0ceca8d6816e4ea4b317b777795c13d49eef0c817fee511`）、`vendor/app.css`（291,966 B，sha256 `db9997fe21b55057eb9e16d6c73b86bafe00ff9345cdd19980ec4db2235528b3`）、`vendor/fonts/inter-latin-wght-normal.woff2`（48,368 B）。
- 为什么用 IIFE：Chrome 在 `file://` 下会以 CORS 拦截裸 ES module 导入；esbuild 把 React + Mantine + 图标打成普通 `<script src>` 可加载的 IIFE，`index.html` 只有 1 个 `<link>` 和 1 个 `<script>`。
- `index.html` 内联脚本只有 `<head>` 中的首屏主题解析；页面在 `file://` 下运行，CDP Network 记录只有 4 个 `file://` 请求（index.html、app.css、app.js、Inter woff2），**零个非 file:// 请求**。
- 应用源码（`main.jsx`、`app.css`）留在构建临时目录 `/tmp/mantine-build/src/`，交付物是预构建产物；本仓库无构建步骤。重新构建需按上面的命令与版本。

## 页面结构

- `AppShell`：顶部 60px 应用栏 + 248px（折叠 72px）左侧导航 + 主区 + 32px 底部状态栏。
- 顶栏：Mantine `Burger`（仅移动端可见）、蓝底 R 标 + 应用名、面包屑（`工作台 / 当前视图`）、全局搜索（`TextInput`，`/` 键盘聚焦）、通知铃（`Indicator` 未读数 + `Popover` 通知列表 + 全部已读）、`data-theme-toggle` 主题按钮（`aria-label` 随主题切换）、头像 `Menu`（个人资料 / 偏好设置 / 退出登录）、三个装饰窗口圆点（仅桌面）。
- 侧栏：工作区头像块，分组导航（工作：概览/工单/资产/团队；洞察：报表/动态），`NavLink` 选中态，工单未展开计数；底部 设置 / 帮助与文档 / 版本 + 折叠按钮。折叠态只保留图标并居中。
- 主区视图：`概览`（4 张 KPI 卡、7 天柱状图、当前队列、最近动态、本周目标）、`工单`（状态 `SegmentedControl`、计数、刷新、可排序 6 列表格、复选与批量完成条、右侧最近动态 + 今日值班）、`资产`（可排序资产表）、`团队`（成员卡片 + 负载 `Progress`，可跳转按成员过滤工单）、`报表`（KPI + 柱图 + 团队占比条）、`动态`、`设置`（主题/密度 `SegmentedControl`、工作区名、默认视图 `Select`、通知/自动归档 `Switch`、保存反馈）。
- 浮层：工单详情 `Drawer`（状态操作 / 描述 / 处理记录）、新建工单 `Modal`（标题、状态下拉、优先级下拉、负责人下拉、说明）、通知 `Popover`、头像 `Menu`、移动端导航 `Drawer`（286px）。
- 交互：侧栏折叠/展开、7 个视图切换、头部全局搜索过滤（非工单/资产视图输入时自动跳工单）、表格列排序（编号/标题/状态/优先级/负责人/更新时间）、按状态筛选、全选/单选/表头半选、批量完成、刷新/导出提示、行点击打开详情抽屉、抽屉内改状态、新建工单写入列表并更新计数、通知列表 + 全部已读、主题切换并持久化、`/` 聚焦搜索、移动端抽屉导航、设置保存/开关/密度变化（`html[data-density]` 收缩表格行高）、“查看工单” 按成员预填搜索。
- 响应式：≤1180px 右侧面板落到主列下方；≤1024px 隐藏面包屑与装饰圆点、页边距 16px、团队卡 2 列；≤768px 侧栏隐藏、`Burger` 出现、内容改由左侧 `Drawer` 导航、KPI 2 列、隐藏优先级/负责人/更新时间列、表格自适应（无内部横向滚动）、页边距 14/12px、团队卡 1 列；≤560px 隐藏搜索框 `Kbd` 与负责人列。

## 主题（light + dark）

- 契约：`<html data-theme="light|dark">` 为唯一事实来源；`<head>` 内联脚本在首屏前解析 `localStorage["atlas-theme:mantine"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`；顶栏一个可见按钮带 `data-theme-toggle` 与可访问名称（`切换到深色主题` / `切换到浅色主题`），点击翻转并写回 localStorage，刷新后保持。
- 两套配色只写在同一组 `--app-*` CSS 变量的两个块：`:root` 与 `html[data-theme="dark"]`（背景、表面、次级表面、文字、弱文字、边线、强调、强调柔底、导航底/选中、状态栏、窗口圆点、阴影、图表、头像等角色）。组件规则只引用 `var(--app-*)`，不出现裸 hex。
- Mantine 组件主题：`MantineProvider forceColorScheme={theme}` 驱动 `data-mantine-color-scheme`；另有一条 `:root[data-mantine-color-scheme]` 映射规则把 Mantine 语义变量（`--mantine-color-body/text/dimmed/default/*`）指向 `var(--app-*)`，因此 Mantine 组件与自绘层使用同一套角色，暗色切换时一起翻转。Mantine 自身的 `#228BE6` 主色与调色板在两种主题下保留。
- 切换时翻转的角色：页面/表面/次级表面底色、文字与弱文字、边框、卡片阴影、导航与状态栏底、图表轨道、头像底、强调柔底；强调蓝与结构不变。
- 实测（CDP，Chromium headless）：
  - 浅色：`data-theme=light`、`data-mantine-color-scheme=light`；body `rgb(246,247,249)`、文字 `rgb(31,35,41)`、顶栏 `rgb(255,255,255)`、卡片边 `rgb(233,236,239)`、活动导航底 `rgb(231,245,255)`；主按钮 `rgb(34,139,230)`（#228BE6）白字、圆角 8px、高 36px；标题 24px / 650；正文 16px / 24.8px；KPI 卡圆角 10px、阴影 `0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.04)`；顶栏无阴影；`--mantine-radius-sm` 徽标 4px。
  - 深色：`data-theme=dark`、`data-mantine-color-scheme=dark`；body `rgb(26,27,30)`、文字 `rgb(233,236,239)`、顶栏/卡片 `rgb(36,38,43)`、侧栏 `rgb(31,33,37)`、卡片边 `rgb(52,55,61)`；`localStorage` 存为 `dark`，刷新后仍 `data-theme=dark`，按钮 `aria-label` 变为 `切换到浅色主题`。
  - 文档站浅色参考对应本页浅色；暗色参考对应 Mantine 包内暗色 token（文档站暗色未取得截图，见上）。

## 截图

- `preview.png`、`preview-light.png` — 1440×900 概览浅色（主主题）。
- `preview-dark.png` — 1440×900 概览深色。
- `preview-390.png` — 390×844 概览移动端浅色。
- `refs/ref-mantine.png`、`refs/ref-mantine-app-shell.png`、`refs/ref-mantine-table.png`、`refs/ref-mantine-modal.png` — 参考站实拍。
- `refs/state-collapsed.png`（72px 图标侧栏）、`refs/state-tickets.png`（工单表）、`refs/state-drawer.png`（详情抽屉）、`refs/state-modal.png`（新建弹窗）、`refs/state-notifications.png`（通知面板）、`refs/state-mobile-nav.png`（移动端导航抽屉）、`refs/state-mobile-tickets.png`（移动端工单表）。

## 验收（Chromium headless，CDP，端口 9346，2026-12-24/25）

- 桌面 1440×900：`scrollWidth == clientWidth == 1440`；顶栏 60px，侧栏 248px，body 浅色 `rgb(246,247,249)`；`MantineProvider forceColorScheme` 生效（`data-mantine-color-scheme` 与 `data-theme` 一致）。
- 侧栏折叠：宽 248 → 72px，导航文字可见数 0，页面无溢出。
- 视图切换：点“工单”后标题 `工单`、面包屑 `工单`、表头 编号/标题/状态/优先级/负责人/更新时间、14 行、`14 条工单`。
- 搜索 `RV-2841`：1 行，计数 `1 条工单 · 匹配“RV-2841”`，首行 `RV-2841`；清空恢复 14 行。
- 状态筛选“待处理”：4 行、`4 条工单`、4 个“待处理”徽标。
- 排序“编号”：首行 `RV-2828`，表头 `data-sorted` 为“编号”。
- 选择：勾选 2 行 → `已选 2 项` 批量条、2 行 `data-selected`、表头 `indeterminate=true`；批量完成 → 提示 `已将 2 项工单标记为已完成`、批量条消失、选中清零。
- 详情抽屉：标题 `RV-2828`、正文标题 `档案室温湿度传感器校准`、2 条处理记录；点“开始处理” → 提示 `RV-2828 已更新为进行中`。
- 新建弹窗：标题 `新建工单`、7 个输入控件；填写后创建 → 弹窗关闭、行数 14 → 15、提示 `已创建工单 RV-2842`、导航计数 8 → 9。
- 通知：面板 3 条、未读徽标 `2`；全部已读 → 徽标隐藏、提示 `全部通知已标为已读`。
- 深色切换：`data-theme`/`data-mantine-color-scheme` 均变 `dark`，body/顶栏/侧栏/卡片/边线计算值见上，localStorage 写入 `dark`，刷新保持，再切回浅色。
- 宽度矩阵（1440/1280/1024/768/390）：`scrollWidth == clientWidth` 全部相等（1440/1280/1024/768/390），`body.scrollWidth` 同样无溢出，顶栏 `scrollWidth - clientWidth = 0`。
- 移动端 390×844：`Burger` 显示、侧栏 `display:none`、KPI 两列 `178px 178px`、页边距 `14px 12px 22px`、搜索框宽 120px、品牌名/面包屑隐藏、无头部溢出；打开抽屉导航宽 286px、8 个导航项；切到工单后抽屉关闭、14 行、可见列 = 选择/编号/标题/状态、表格 `scrollWidth == clientWidth == 364`、徽标无截断。
- 控制台错误 0；网络请求仅 4 个 `file://` 资源（index.html、vendor/app.css、vendor/app.js、vendor/fonts/inter-latin-wght-normal.woff2），无任何 http(s) 请求。
- `node /tmp/atlas-tools/verify.mjs mantine` → `ok mantine`（1440/1280/1024/768/390/360 宽度无溢出、零控制台错误、浅/深 `prefers-color-scheme` 对应 `data-theme`、切换后刷新保持、所需截图齐全）。

## 未验证 / 降级项

- 文档站暗色截图未取得：在 CDP 中把 `prefers-color-scheme` 设为 dark 后重载 https://mantine.dev/core/app-shell/ ，站点仍输出 `data-mantine-color-scheme="light"`（自身持久化）。暗色依据改为包内 `styles.css` 的暗色块与该案页面实测计算值。
- 参考站截图未覆盖 Mantine 文档站的全部组件示例，只实拍了首页、AppShell、Table 示例与 Modal 打开态。
- 应用源码未放入仓库（仅构建产物进入 `vendor/`）：`main.jsx` / `app.css` 在 `/tmp/mantine-build/src/`，如需复现按本文构建命令与精确版本重装依赖；仓库保持“无构建步骤”。

## 可调分栏（2026-12-25）

桌面分栏可调：AppShell navbar 宽度（页面级 `--atlas-navbar-w`，180px–35%），在 ≥768px 时映射到 AppShell 的 `--app-shell-navbar-width` / `--app-shell-navbar-offset`，不改 vendor 包；≤767px 导航变收起式时分隔条隐藏。持久化键 `atlas-split:mantine`。
