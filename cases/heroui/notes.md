# heroui — HeroUI v3 活动策划台（Lanyard）

虚构产品：**Lanyard 活动策划台**，为虚构活动「河岸开源周 2026」准备的活动运营工作台：概览、日程、嘉宾、预算四个视图，加上抽屉详情、弹窗表单、确认对话框、通知面板、Toast 与可调侧栏。界面全部使用真实的 HeroUI v3（`@heroui/react` 3.2.9）React 组件与 `@heroui/styles` 默认主题；应用名、嘉宾、场次、金额与文案全部虚构，未复用 HeroUI 的品牌名、Logo、文案或插图。主主题为浅色，同时提供深色主题。

## 参考站点（实际查看，2026-12-25）

截图均为 headless Chromium 1440×900 实拍，`refs/` 下每张参考图对应下方一行：

| URL | 截图 | 实际观察 / 复用 |
| --- | --- | --- |
| https://heroui.com/ （200） | `refs/ref-heroui-home.png` | 首页浅色：浅灰画布上叠白色圆角卡片，主色只有一个亮蓝 `#0485f7`；主按钮是胶囊（约 24px 圆角、36px 高），导航是 16px 圆角的低对比白胶囊；标题 Inter 粗体、字距收紧。复用其「画布—白卡片—单一强调」的页面骨架与胶囊语言。 |
| https://heroui.com/ （prefers-color-scheme: dark） | `refs/ref-heroui-home-dark.png` | 首页深色：画布近黑（`#060607` 级），卡片抬到 `#18181b` 级，文字翻为近白；亮蓝强调不变，卡片改用极淡的内描边而不是浅色阴影。复用其深色 surface 分级与强调色不翻转的做法。 |
| https://heroui.com/en/docs/react/getting-started/quick-start （200） | `refs/ref-heroui-quickstart.png` | 文档壳本身：左侧分组导航（选中项浅底胶囊）、右侧目录、正文 16px、H1 约 30px / 600 / 字距 -0.66px；代码块灰底圆角。正文与组件示例区的层级、间距、卡片承载方式被复用到案例的概览页。 |
| 同上（prefers-color-scheme: dark） | `refs/ref-heroui-quickstart-dark.png` | 文档站深色：画布 `#060607` 级、卡片 `#18181b` 级、边框 `#28282c` 级，代码块与提示块同步翻转；蓝色强调与圆角体系不变。深色主题按这组角色值构建并实测。 |
| https://heroui.com/en/docs/react/components/button （200） | `refs/ref-heroui-button.png` | 组件页示例区里默认按钮为胶囊形：`border-radius 24px`、高 `36px`、字号 `14px`、字重 `500`、无投影；主按钮亮蓝底近白字，`secondary` 是中性灰底，`tertiary/ghost` 是无底或透明低强调。案例的主/次/低强调按钮与图标按钮都用这些真实变体，不自绘。 |
| https://heroui.com/en/docs/react/components/card （200） | `refs/ref-heroui-card.png` | 卡片为白底、`border-radius 24px`（`min(32px, radius-3xl)`），阴影只有 `0 0 0 1px rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.04)`；另有 `secondary/tertiary` 等无阴影的填充内饰面。案例的 KPI 卡、日程卡、预算卡沿用这套 24px 圆角 + 多级 surface 的层次。 |
| https://heroui.com/en/docs/react/components/table （200） | `refs/ref-heroui-table.png` | 表格是「灰色外壳 + 白色卡片表体」：根容器 `bg-surface-secondary` 圆角、内边距 4px，表体白底；表头轻量，无竖线，行间发丝分隔；空状态为居中提示。案例的嘉宾表沿用灰底外壳 + 白表体与 6 行分页。 |
| https://heroui.com/en/docs/react/components/modal （200） | `refs/ref-heroui-modal.png` | 弹窗是居中浮层卡片：白底、24px 级圆角、`shadow-overlay`、半透明黑遮罩；头部带圆形图标块，页脚右对齐「低强调取消 + 亮蓝主操作」。案例的新建日程 / 邀请嘉宾 / 登记支出三个 Modal 与删除确认 AlertDialog 都复刻这套头部图标 + 页脚顺序。 |
| https://heroui.com/en/docs/react/components/drawer （200） | `refs/ref-heroui-drawer.png` | 抽屉从右滑出（桌面 384px），圆角 0、`shadow-overlay`，带关闭按钮与底部操作；移动端可从左滑出做导航。案例的日程/嘉宾详情抽屉与 390px 导航抽屉使用真实 `Drawer`。 |
| https://heroui.com/en/docs/react/components/tabs （200） | `refs/ref-heroui-tabs.png` | Tabs 是胶囊轨道：轨道 `bg-fill` 圆角胶囊，选中项为白色小胶囊，未选中为弱文字；下方 `TabPanel` 承载内容。案例的日程日期筛选是真实 `Tabs`（含 `ListContainer` 溢出滚动）。 |
| https://heroui.com/en/docs/react/components/input （200） | `refs/ref-heroui-input.png` | 输入框为实心浅灰填充、无默认边框（`--field-border: transparent`）、字段圆角 12px（`radius * 1.5`），聚焦时显示 accent 环；标签 14px 中等字重。案例的全部表单字段沿用真实 `TextField` / `SearchField` / `NumberField` 默认外观，不额外描边。 |
| https://heroui.com/en/docs/react/components/switch （200） | `refs/ref-heroui-switch.png` | Switch 是胶囊轨道 + 圆形滑块，选中轨道为亮蓝；与 Checkbox 一起展示表单与状态语义。案例的概览待办清单使用真实 `Checkbox`，主题按钮是 `Button`（未引 HeroUI 的 system 主题 hook，见主题一节）。 |
| https://heroui.com/en/docs/react/components/chip （200） | `refs/ref-heroui-chip.png` | Chip 是 16px 胶囊；`soft` 变体是浅色柔底（accent-soft / success-soft / warning-soft / danger-soft）配对应彩字。案例的分会场、嘉宾角色与状态、支出分类都用 `Chip variant="soft"` 的语义色，不手写色值。 |
| https://heroui.com/en/docs/react/getting-started/theming （200） | `refs/ref-heroui-theming.png` | 主题文档页给出 `@import "tailwindcss"; @import "@heroui/styles";` 的接入方式与 `class="light"|"dark"`、`data-theme` 切换约定；文档里的 token 表与随包发布的设计说明一致（`--radius: 0.5rem`、`--field-radius: radius*1.5`）。案例直接 import 了这两个文件，并用 `html[data-theme]` 驱动 HeroUI 自带的 `[data-theme="dark"]` 选择器。 |

### 从实际页面读到的 HeroUI 默认主题 token（2026-12-25，CDP 读取 computed 值，oklch 换算为 hex）

浅色：

| 角色 | 变量 | 值（hex 约值） |
| --- | --- | --- |
| 画布 / 文字 | `--background` / `--foreground` | `#f5f5f5` / `#18181b` |
| 表面 / 次级 / 三级 | `--surface` / `--surface-secondary` / `--surface-tertiary` | `#ffffff` / `#efeff0` / `#eaeaeb` |
| 弱文字 | `--muted` | `#71717a` |
| 中性控件 | `--default` | `#ebebec` |
| 强调 | `--accent`（`--accent-foreground` 为近白） | `#0485f7` |
| 状态 | `--success` / `--warning` / `--danger` | `#17c964` / `#f5a524` / `#ff383c` |
| 边线 / 分隔 | `--border` / `--separator` | `#dedee0` / `#e4e4e7` |
| 圆角 | `--radius` / `--field-radius` | `0.5rem`（8px） / `0.75rem`（12px） |

深色：

| 角色 | 值（hex 约值） |
| --- | --- |
| 画布 / 文字 | `#060607` / `#fcfcfc` |
| 表面 / 次级 / 三级 | `#18181b` / `#232325` / `#262728` |
| 弱文字 | `#9f9fa9` |
| 中性控件 | `#27272a` |
| 强调 | `#0485f7`（不变） |
| 状态 | `success #17c964`、`warning #f7b750`、`danger #db3b3e` |
| 边线 / 分隔 | `#28282c` / `#212124` |

- 实测组件尺寸（浅色文档站与案例页面一致）：主按钮高 36px、圆角 24px、字号 14px / 500、无投影；卡片圆角 24px、阴影 `0 0 0 1px rgba(0,0,0,.04), 0 1px 2px rgba(0,0,0,.04)`（深色改为 `0 0 0 1px rgba(255,255,255,.14), 0 1px 2px rgba(0,0,0,.4)`）；导航项高 40px、圆角 16px、字号 14px；正文 16px。
- 复用：HeroUI 默认主题的整套语义角色、surface 分级、发丝边线、24px 卡片 / 16px 导航 / 12px 字段圆角、胶囊按钮与 Chip、Inter 字体、单一亮蓝强调；未复用 HeroUI 的站点文案、品牌插图或 Pro 模板。
- 取舍备注：HeroUI v3 的库本体（`@heroui/react`、`@heroui/styles`）是 Apache-2.0 开源且可商用；官网站上的 HeroUI Pro 是另售的付费模板/额外组件，案例只用开源库，未引入 Pro 资源。

## 库（真实使用，全部本地 vendor，离线运行）

| 包 | 版本 | License | 本地路径 / 用途 |
| --- | --- | --- | --- |
| @heroui/react | 3.2.9 | Apache-2.0 | `vendor/app.js` — Alert、AlertDialog、Avatar、AvatarGroup、Badge、Button、Card、Checkbox、Chip、Drawer、Dropdown、EmptyState、Kbd、ListBox、Meter、Modal、NumberField、Pagination、Popover、ProgressBar、ProgressCircle、SearchField、Select、Separator、Table、Tabs、TextArea、TextField、Toast、Tooltip 等真实组件 |
| @heroui/styles | 3.2.9 | Apache-2.0 | `vendor/app.css` — 默认主题 token、组件样式（`@import "@heroui/styles"` 后由 Tailwind CLI 编译） |
| react | 19.3.1 | MIT | `vendor/app.js`（HeroUI v3 要求 React 19） |
| react-dom | 19.3.1 | MIT | `vendor/app.js`（含 `scheduler` 0.28.0，MIT） |
| react-aria-components | 1.23.0 | Apache-2.0 | `vendor/app.js`（HeroUI v3 的底层无障碍原语） |
| react-aria | 3.54.0 | Apache-2.0 | `vendor/app.js`（含 `react-stately` 3.52.0，Apache-2.0） |
| @internationalized/date | 3.12.4 | Apache-2.0 | `vendor/app.js`（含 number 3.6.10 / string 3.2.10 / @react-types/shared 3.37.1） |
| lucide-react | 1.96.0 | ISC | `vendor/app.js` — 全部图标（LayoutDashboard / CalendarDays / Users / Wallet / Bell / Menu / Sun / Moon / Plus / Ticket 等），无手写 SVG |
| @fontsource-variable/inter | 5.3.2 | OFL-1.1 | `vendor/fonts/inter-latin-wght-normal.woff2`（48,368 B），`@font-face` 在 `vendor/app.css` |
| tailwindcss | 4.1.18 | MIT | 构建工具，编译 `vendor/app.css`；`@tailwindcss/cli` 4.1.18 同为 MIT |
| esbuild | 0.25.12 | MIT | 仅构建工具，不随页面发布 |
| clsx / tailwind-variants / input-otp / client-only / use-sync-external-store | 2.1.1 / 4.1.0 / 1.5.0 / 0.0.1 / 1.7.0 | MIT | `vendor/app.js`（HeroUI 与 React Aria 的传递依赖） |

License 文本存放在 `vendor/licenses/`（20 个文件）：`LICENSE-heroui-react.txt`、`LICENSE-heroui-styles.txt`、`LICENSE-react.txt`、`LICENSE-react-dom.txt`、`LICENSE-scheduler.txt`、`LICENSE-react-aria.txt`、`LICENSE-react-aria-components.txt`、`LICENSE-react-stately.txt`、`LICENSE-internationalized-date.txt`、`LICENSE-internationalized-number.txt`、`LICENSE-internationalized-string.txt`、`LICENSE-lucide-react.txt`、`LICENSE-fontsource-variable-inter.txt`、`LICENSE-tailwindcss.txt`、`LICENSE-tailwindcss-cli.txt`、`LICENSE-esbuild.txt`、`LICENSE-clsx.txt`、`LICENSE-tailwind-variants.txt`、`LICENSE-input-otp.txt`、`LICENSE-use-sync-external-store.txt`。`client-only` 0.0.1 是只有标记文件的 MIT 包，npm 包内不带 LICENSE 文本。

### 构建命令（Tailwind CLI + esbuild，单文件 IIFE）

```bash
mkdir -p /tmp/heroui-build/src/views /tmp/heroui-build/src/fonts && cd /tmp/heroui-build
npm init -y
npm install --no-audit --no-fund react@19.3.1 react-dom@19.3.1 \
  @heroui/react@3.2.9 @heroui/styles@3.2.9 react-aria@3.54.0 \
  react-aria-components@1.23.0 @internationalized/date@3.12.4 \
  lucide-react@1.96.0 tailwindcss@4.1.18 @tailwindcss/cli@4.1.18 \
  esbuild@0.25.12 @fontsource-variable/inter@5.3.2
cp node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2 src/fonts/
# src/theme.css： @import "tailwindcss"; @import "@heroui/styles"; + Inter @font-face + .app-* 布局
# src/main.jsx 等应用源码见下；打包后把产物复制进 cases/heroui/vendor/ 与 vendor/fonts/
./node_modules/.bin/tailwindcss -i src/theme.css -o out/app.css --minify
./node_modules/.bin/esbuild src/main.jsx --bundle --minify --format=iife --target=es2020 \
  --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=out/app.js
cp out/app.js out/app.css /home/nite/dev/ui-style-atlas/.agents/worktrees/heroui-case/cases/heroui/vendor/
cp src/fonts/inter-latin-wght-normal.woff2 .../cases/heroui/vendor/fonts/
```

- 产物：`vendor/app.js`（925,886 B，sha256 `0e1bdaaa2ccbde2cab40246f0d03440aea8f5f24083602a5f31901d740c7b7c2`）、`vendor/app.css`（475,615 B，sha256 `f69285da3a017e6a628f6fa46d8fb7fa2c3bfb9ba4a92749a090dbaa4cf21d60`）、`vendor/fonts/inter-latin-wght-normal.woff2`（48,368 B，sha256 `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90`）。
- Tailwind CLI 会打印 `Unknown at rule: @property` 警告（HeroUI 样式里的 `@property` 规则），不影响产物，产物内包含 `@property` 声明与全部 `.button` / `.card` / `.chip` / `.table-root` / `.drawer__dialog` 样式。
- 为什么用 IIFE：Chrome 在 `file://` 下会以 CORS 拦截裸 ES module 导入；esbuild 把 React + HeroUI + React Aria + 图标打成普通 `<script src>` 可加载的 IIFE，`index.html` 只有 1 个 `<link>` 和 1 个 `<script>`。
- 应用源码（`src/main.jsx`、`src/App.jsx`、`src/theme.css`、`src/constants.js`、`src/data.js`、`src/ui.jsx`、`src/overlays.jsx`、`src/views/{Overview,Agenda,Guests,Budget}.jsx`）留在构建临时目录 `/tmp/heroui-build/src/`（与 mantine 案例相同做法），交付物是预构建产物，本仓库保持无构建步骤；复现按上面的命令与精确版本。

## 页面结构

- 布局：`app-shell` 桌面为 `grid-template-columns: var(--atlas-sidebar-w, 248px) minmax(0, 1fr)`、全高；`app-sidebar` ≥900px 显示、内侧滚动；`app-main` 为顶栏（header）+ 可滚动 `app-content`（`max-w-[1200px]`）。390px 时侧栏隐藏，导航改由左侧 `Drawer` 提供。
- 侧栏：品牌块（Ticket 图标 + Lanyard / 活动策划台）、当前活动卡、四项导航（概览 / 日程 / 嘉宾 14 / 预算）、筹备进度卡（`ProgressBar` 67%）、底部 `快速搜索 Kbd ⌘K`。
- 顶栏：汉堡按钮（仅 <900px）、视图标题 + 副标题、全局 `SearchField`（xl 才出现；其他宽度用各视图自己 `lg:hidden` 搜索框，⌘K 与 `/` 聚焦可见搜索框）、通知按钮（红点 + `Popover` 4 条通知 + 全部已读）、`data-theme-toggle` 主题按钮、账户 `Dropdown`（个人资料 / 偏好设置 / 退出登录）、主演按钮（概览/日程 = 添加日程，嘉宾 = 邀请嘉宾，预算 = 登记支出；`<640px` 显示为「新建」）。
- `概览`：`Alert` 提示（距开幕 10 天 + 查看日程或清除）、Hero 卡（`Chip 筹备中 / 第 3 届`、标题、`AvatarGroup` 5 人 + `ProgressCircle` 67% + 复制活动页链接按钮）、4 张统计卡（报名 1,284 / 确认嘉宾 8 / 预算使用 ¥86,400 / 待办 2，均带 `Chip`）、近期日程列表（`Avatar` + 分会场 `Chip`）、待办清单（真实 `Checkbox` + `TextField` 新增，进度条联动）。
- `日程`：真实 `Tabs`（全部 / 10/17 周六 / 10/18 周日 / 10/19 周一，含 `Tabs.Panel` 与溢出滚动箭头）、`SearchField`、分会场 `Select`（`ListBox` 选项）、日期场次计数 + 清除筛选、`Card` 列表（时间、标题、分会场 soft `Chip`、已满员 warning `Chip`、`MapPin`/`Clock`/`Users` 元信息、讲师头像、详情按钮）、空状态（`EmptyState` 包装 + 清除筛选）。
- `嘉宾`：搜索 + 状态 `Select`；≥900px 用真实 `Table`（`Table.ScrollContainer` + `Table.Content`，**嘉宾/角色/状态** 三列可排序，列含头像/机构、角色 soft `Chip`、状态 soft `Chip`、议题、邀请日期、行内 `Dropdown` 操作），`Pagination` 每页 6 位（3 页）与「第 1–6 位 · 共 14 位」摘要；<900px 用 `useMediaQuery('(min-width: 900px)')` 切成卡片列表（头像、角色/状态 `Chip`、议题、行内 `Dropdown`），分页共用。
- `预算`：总预算卡（`ProgressBar` 72%、已使用/剩余/金额）、分类预算卡（5 个真实 `Meter`，分类按 tone 着色、超支切 danger）、支出明细列表（8 条虚构记录，金额 tabular-nums）、视图内搜索（`lg:hidden`）；超支/搜索/空状态都有处理。
- 浮层：`SessionModal`（标题必填校验 + 错误 `TextField isInvalid`、日期/开始时间/讲师三个 `Select`、时长 `NumberField`、场地 `TextField`、简介 `TextArea`，按开始时间与时长自动算结束时间并在页脚提示）、`GuestModal`（姓名必填、机构、角色 `Select`、议题、简介；提交后先记为「待回复」）、`ExpenseModal`（项目必填、金额 `NumberField` 默认 1,000、分类 `Select`）、`SessionDrawer`（分会场/日期 `Chip`、标题、简介、时间/场地 `Card` 内饰面、报名 `ProgressBar`、讲师卡、底部删除日程/关闭）、`GuestDrawer`（角色/状态/邀请日期 `Chip`、议题/状态卡、底部移除嘉宾/关闭）、`DeleteConfirm`（真实 `AlertDialog`，带圆圈断号图标、取消与 danger 确认）、移动端导航 `Drawer`（`placement="left"`，标题「导航」+ 品牌/活动卡/导航/筹备进度/搜索 Kbd）、通知 `Popover`、账户 `Dropdown`、`Toast.Provider placement="top end" width={360}`。
- 交互：侧栏拖拽 / 键盘 / 双击分栏（见下）；四个视图切换；日程按日期 `Tabs`、分会场 `Select`、搜索过滤、清除筛选；新建日程（空标题阻止提交，成功关闭弹窗、列表 10→11、Toast「已添加日程」）；日程详情抽屉 → 删除日程 → `AlertDialog` 确认 → 移除并 Toast；嘉宾排序（列头点击，`aria-sort` 变化）、分页、状态筛选、行内 `Dropdown`（查看详情 → `GuestDrawer`，移除 → 确认对话框）、新增嘉宾（14→15）；预算登记支出（总计与分类 `Meter` 立即变化）；通知面板「全部已读」（未读圆点消失、`aria-label` 从「通知，4 条未读」变「通知」）；⌘K / `/` 聚焦搜索；主题切换并持久化；`<900px` 汉堡打开导航 `Drawer`，点导航项后自动关闭并切换视图。
- 响应式：`≥900px` 显示 248px 侧栏 + 分栏分隔条，顶栏搜索 `xl`（1280px）显示；`900–1279px` 用视图内搜索框，嘉宾仍是表格；`<900px` 侧栏和分栏隐藏，导航改 Drawer，嘉宾表改卡片列表，顶栏主按钮改「新建」；`<640px` 顶栏标题旁副标题收起（不参与布局）、表单字段排成单列、Modal 撑满 358×812 并内部滚动；390px 概览为移动专属顺序（Alert → Hero → 2 列统计卡 → 列表面板），日程卡为竖排布局，Tabs 轨道横向滚动。

## 主题（light + dark）

- 契约：`<html data-theme="light|dark">` 为唯一事实来源；`<head>` 内联脚本在首屏前解析 `localStorage["atlas-theme:heroui"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`；顶栏一个可见按钮带 `data-theme-toggle` 与可访问名称（`切换到深色主题` / `切换到浅色主题`），点击翻转并写回 localStorage，刷新后保持。
- 两套配色完全来自 HeroUI 自身主题：`@heroui/styles` 的默认主题已定义 `[data-theme="dark"]` 块（`--background` / `--foreground` / `--surface*` / `--border` / `--separator` / `--muted` / `--default` 等角色），案例不写任何自有配色变量或裸 hex，组件只用 `bg-surface`、`text-muted`、`border-separator` 等语义 utility 与 HeroUI 组件；切换 `html[data-theme]` 即整套翻转。
- 未使用 HeroUI 的 `useTheme`（它写 `document.documentElement.classList` 并自行持久化，和本仓库的 `data-theme` 契约及 `atlas-theme:<id>` 键不同）；主题按钮与状态直接读写 `data-theme` 与 `atlas-theme:heroui`，因此没有第二个主题来源。
- 切换时翻转的角色：画布 / 表面 / 次级表面、文字与弱文字、边线 / 分隔、中性控件底、卡片与浮层阴影、头像与状态 soft 底；亮蓝强调、状态色语义、圆角、按钮形状与布局不变。
- 实测（CDP，Chromium headless，2026-12-25）：
  - 浅色：`data-theme=light`；body 背景 `oklch(0.9702 0 0)`（≈ `#f5f5f5`）、文字 `oklch(0.2103 0.0059 285.89)`（≈ `#18181b`）；`--surface #ffffff`、`--surface-secondary #efeff0`、`--accent #0485f7`、`--radius .5rem`、`--border #dedee0`；font-family `"Inter Variable", Inter, ui-sans-serif, system-ui, ...`；主按钮 高 36px / 圆角 24px / 背景 ≈ `#0485f7` / 文字近白 / 14px / 500 / 无阴影；卡片 圆角 24px / 白底 / `rgba(0,0,0,.04) 0 0 0 1px, rgba(0,0,0,.04) 0 1px 2px 0`；导航项 高 40px / 圆角 16px / 活动项白底；本页 H1 24px / 600 / -0.6px。
  - 深色：`data-theme=dark`；body 背景 `oklch(0.12 0.005 285.823)`（≈ `#060607`）、文字 ≈ `#fcfcfc`；`--surface #18181b`、`--surface-secondary #232325`、`--border #28282c`、`--radius .5rem`；卡片阴影翻为 `rgba(255,255,255,.14) 0 0 0 1px, rgba(0,0,0,.4) 0 1px 2px 0`；主按钮仍 ≈ `#0485f7`；`localStorage` 写入 `dark`，刷新后仍 `data-theme=dark`，按钮 `aria-label` 变 `切换到浅色主题`。
  - 文档站浅色与 `ref-heroui-home.png`/`ref-heroui-quickstart.png` 对应本页浅色；文档站深色与 `ref-heroui-home-dark.png`/`ref-heroui-quickstart-dark.png` 对应本页深色。

## 可调分栏（侧栏宽度）

- 分隔条由 React 应用渲染（`.app-shell` 之外、`position: fixed`）：`<div role="separator" aria-orientation="vertical" aria-label="调整侧栏宽度" aria-valuenow="248" aria-valuemin="200" aria-valuemax="320" tabindex="0" data-split="sidebar" data-var="--atlas-sidebar-w" data-axis="x" class="atlas-splitter">`；`index.html` 的内联 `<style>` 只负责它的位置/外观（`left: calc(var(--atlas-sidebar-w, 248px) - 4.5px)`，≥900px 才显示）。
- 只写 `--atlas-sidebar-w` 一个 CSS 变量（`.app-shell` 的 `grid-template-columns` 读取它），范围 200–320px 且为另一侧保留 600px；指针拖拽跟随指针，`ArrowLeft/ArrowRight` 16px、`Shift` 64px，双击恢复 CSS 默认（清除内联变量）；`Home/End` 到两端。
- 持久化：`localStorage["atlas-split:heroui"]` 为 `{"sidebar": N}`；仅在 `(min-width: 900px)` 匹配时恢复，<900px 清除内联变量让移动布局沿用自身宽度；`aria-valuenow` 同步。
- 实测：初始 `aria-valuenow=248`；聚焦后 `Shift+ArrowRight` → 内联 `--atlas-sidebar-w: 312px`、存储 `{"sidebar":312}`、`aria-valuenow=312`；双击 → 内联变量清除、存储 `{}`、`aria-valuenow=248`；390px 下分隔条 `display:none`。

## 截图

- `preview.png`、`preview-light.png` — 1440×900 概览浅色（主主题）。
- `preview-dark.png` — 1440×900 概览深色。
- `preview-390.png` — 390×844 概览移动端浅色。
- `refs/ref-heroui-*.png` — 14 张 heroui.com 参考站实拍（见上表）。
- `refs/state-agenda.png`（日程视图）、`state-session-modal.png`（新建日程弹窗）、`state-session-drawer.png`（日程详情抽屉）、`state-confirm.png`（删除确认 AlertDialog）、`state-guests.png`（嘉宾表，按角色排序）、`state-guest-drawer.png`（嘉宾抽屉）、`state-budget.png`（预算）、`state-expense-modal.png`（登记支出弹窗）、`state-dark.png`（深色嘉宾表）、`state-notifications.png`（通知 Popover）、`state-splitter.png`（侧栏拖到 312px）、`state-mobile-nav.png`（390 导航抽屉）、`state-mobile-agenda.png`、`state-mobile-guests.png`、`state-mobile-budget.png`、`state-mobile-modal.png`（390 新建日程弹窗）。

## 验收（Chromium headless，CDP，端口 9411，2026-12-25）

- 桌面 1440×900：`scrollWidth == clientWidth == 1440`；顶栏、侧栏、内容区、四视图渲染正常，主题切换、分栏、表单、抽屉、Toast 全部可用；控制台错误 0。
- 宽度矩阵（1440 / 1280 / 1024 / 900 / 899 / 768 / 390）× 四个视图（概览 / 日程 / 嘉宾 / 预算）：`documentElement.scrollWidth == clientWidth` 全部相等，无横向溢出；控制台错误 0。
- 离线请求：CDP Network 记录只有 4 个 `file://` 请求（`cases/heroui/index.html`、`vendor/app.css`、`vendor/app.js`、`vendor/fonts/inter-latin-wght-normal.woff2`），**零个 http(s) 请求**；`document.fonts.check('16px "Inter Variable"')` 为 `true`。
- 主题：`[data-theme-toggle]` 数量为 1（可见）；浅→深写入 `atlas-theme:heroui=dark`，重载后仍为 dark，`aria-label` 同步；再切回浅色；`prefers-color-scheme` 首屏解析脚本符合契约。
- 分栏：`data-split=sidebar`、`role=separator`、`aria-orientation=vertical`、`data-var=--atlas-sidebar-w`、`tabindex=0`；Shift+Arrow 312px / 存储 / 双击重置 / 390 隐藏均通过。
- 日程：Tabs 切 10/18 → 3 个场次；搜索「编译器」→ 1 条；Select 键盘选「主会场」→ 4 条；新建空标题提交被阻止（弹窗保留）；填写标题提交 → 弹窗关闭、列表 10→11、Toast；详情抽屉 → 删除日程 → AlertDialog 确认 → 移除；清空筛选恢复 10 条。
- 嘉宾：排序（角色）首行变 林知远；分页第 2 页 6 行；「共 14 位」；新增嘉宾后「共 15 位」；行内 Dropdown「查看详情」打开 `GuestDrawer`（标题「嘉宾资料」）；状态筛选与搜索可用。
- 预算：登记支出弹窗默认金额 1,000，提交后已用合计 86,400→87,400、列表出现新记录、分类 `Meter` 联动；支出搜索与空状态正常。
- 通知：4 条未读、打开 Popover、全部已读后 `aria-label` 由「通知，4 条未读」变「通知」；账户 Dropdown 可用。
- 390×844：分隔条隐藏；汉堡打开左侧导航 `Drawer`（标题「导航」），点「日程」后抽屉关闭、标题变「日程」；嘉宾视图渲染为卡片列表（6 张/页）；Modal 宽 358 / 高 812 且页面无横向溢出；移动端各视图控制台错误 0。
- `preview*.png` 与 `refs/state-*.png` 在最终代码与字体加载后重新生成；`preview.png` 与 `preview-light.png` 一致（主主题浅色）。

## 未验证 / 降级项

- `refs/` 的 heroui.com 参考截图只覆盖首页（浅/深）、Quickstart（浅/深）与 10 个组件/主题文档页，未覆盖 HeroUI 组件目录的全部页面。
- HeroUI 的 `useTheme`、`ThemeProvider` 未在案例中使用（理由见主题一节）；HeroUI 文档站深色截图由 `prefers-color-scheme` 模拟取得，未逐个组件页拍深色。
- 应用源码未放入仓库（仅构建产物进入 `vendor/`），源码在 `/tmp/heroui-build/src/`；仓库保持无构建步骤，复现需按本文构建命令与精确版本重装依赖。
- 390px 以下与 1440px 以上宽度未测；Safari / Firefox 未测（只测了 Chromium headless）。
