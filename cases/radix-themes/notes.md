# radix-themes — Radix Themes 偏好设置（浅色主主题 / 附深色）

虚构产品：**Trellis**（一个本地优先的通用桌面工作区应用）。页面是它的「偏好设置」独立窗口：
标题栏 + 三个中性装饰窗口点 + 应用标记 + 可见的外观切换按钮；244px 灰调分类侧栏（顶部搜索、
六个分类 + 英文小标注）；右侧白底分组表单（Switch、Select、SegmentedControl、Slider、TextField、
Checkbox、RadioCards、Kbd、Progress、Button）；底部未保存状态 + 取消 / 保存 / 恢复默认。
所有名称、文案、版本号与数据均为虚构；没有复用任何参考站的品牌图、logo 或文案（favicon 是
自绘的 data URI 「T」标记）。

## 参考（均于 2026-12-24 实际打开；截图 1440×900）

| 来源 | URL | 截图 | 实际观察到的内容 / 复用了什么 |
| --- | --- | --- | --- |
| Radix Themes — Getting started | https://www.radix-ui.com/themes/docs/overview/getting-started | `refs/ref-getting-started.png` | 文档正文给出四步：`npm install @radix-ui/themes`、`import "@radix-ui/themes/styles.css"`、用 `<Theme>` 包住根组件、再使用 `Flex/Text/Button` 等组件。页面左侧有组件文档导航。复用了同一装配方式：本地引入 `vendor/radix-themes.css`，应用包在 `<Theme>` 中；文档页自身的代码块、分区排版只作版式旁证，不复制其文案。 |
| Theme overview | https://www.radix-ui.com/themes/docs/theme/overview | `refs/ref-theme-overview.png` | 页面给出 `<Theme accentColor="mint" grayColor="gray" panelBackground="solid" scaling="100%" radius="full">`；说明「一套调好的默认值」、variant 分 classic / soft / surface。复用了 Theme 的五个配置项：`accentColor`、`grayColor`、`radius`、`scaling`、`appearance`（面板背景保持默认；本页自行控制窗口底色）。 |
| Dark mode | https://www.radix-ui.com/themes/docs/theme/dark-mode | `refs/ref-dark-mode.png` | 文档写明默认根 Theme 为 light，`<Theme appearance="dark">` 强制深色，并提供继承系统外观的做法。复用：根 Theme 始终从 `html[data-theme]` 解析后传入 `appearance={light|dark}`，由库内部 `.dark` 类切换自身 token；页面 chrome 的 `html[data-theme="dark"]` 只切换自有的窗口角色变量。 |
| Color | https://www.radix-ui.com/themes/docs/theme/color | `refs/ref-color.png` | 颜色系统由 Radix Colors 驱动；`accentColor` 直接在 Theme 上指定，用于主按钮、链接与交互元素；gray 色阶负责中性表面；每个色阶都有 light / dark / alpha 变体。复用：`accentColor` 作为唯一强调色角色（主按钮、开关、进度、选区、焦点环），灰度由 `grayColor="slate"` 与 Radix 组件 token 提供；外观页的强调色选择器直接改 Theme 的 accentColor。 |
| Radius | https://www.radix-ui.com/themes/docs/theme/radius | `refs/ref-radius.png` | 页面演示 `radius="none | small | medium | large | full"` 与随主题半径缩放的 TextField + Button 组合。复用：外观页「圆角」SegmentedControl 直接映射这 5 个值；窗口自身用 `--radius-5`，卡片 `--radius-4`，控件 3–6px，形成阶梯。安装包 `styles.css` 中实测 token：`--radius-1..6: calc(3/4/6/8/12/16px * var(--scaling) * var(--radius-factor))`。 |
| Typography | https://www.radix-ui.com/themes/docs/theme/typography | `refs/ref-typography.png` | 文档说明 Typography 由 9 级 type scale 与 weight 组成，由 `Heading/Text` 消费。安装包 `styles.css` 中实测：`--font-size-1..9 = 12/14/16/18/20/24/28/35/60px * scaling`，行高 16/20/24/26/…；默认字体是系统字体栈。复用了 `Heading size=5`（20px）、`Text size=2`（14px）与 `size=1`（12px）构成 20 / 13.5 / 12.5px 的三级层次，默认字体栈换成本地 Inter。 |
| Spacing | https://www.radix-ui.com/themes/docs/theme/spacing | —（仅抓取页面文本，未截图） | 页面给出 9 步间距基准：4、8、12、16、24、32、40、48、64px，对应 `--space-1..9`；scaling 会缩放这些值。复用：分组间距 22px、卡片行内边距 12×16、控件间距 `gap` 使用库组件默认的 2/3 档（8/12px）；外观页「界面缩放」直接驱动 Theme 的 `scaling`，实测标题字号 13.5px → 14.175px（105%）。 |
| Switch | https://www.radix-ui.com/themes/docs/components/switch | `refs/ref-switch.png` | `Switch` 支持 `size=1|2|3`、`variant=surface|classic|soft`、`checked/defaultChecked`。复用：所有布尔设置项为 `Switch size="2"`（默认 surface 外观），开关的 on 状态用主题 accent，行标题作为 `aria-label`。 |
| Select | https://www.radix-ui.com/themes/docs/components/select | `refs/ref-select.png` | 由 `Select.Root / Trigger / Content / Item` 组成，`size` 分 1–3。复用：启动行为、语言、强调色、快捷键方案、缓存保留、通知位置等为 `Select.Root size="2"` + `Trigger variant="surface"`，弹出层 `Content position="popper"`；实测键盘 Enter/ArrowDown/Enter 可完整操作，弹层在 Portal 中仍带 `.radix-themes` 主题（库的 Portal 内部包了 Theme）。 |
| SegmentedControl | https://www.radix-ui.com/themes/docs/components/segmented-control | `refs/ref-segmented-control.png` | `SegmentedControl.Root` + `Item`，`size` 1–3。复用：「外观（跟随系统 / 浅色 / 深色）」与「圆角（无 / 小 / 中 / 大 / 全）」使用 size 2；移动端把各段拉成等宽铺满。 |
| Slider | https://www.radix-ui.com/themes/docs/components/slider | `refs/ref-slider.png` | `Slider` 支持单值数组 `value=[x]`、`min/max/step`、size 1–3。复用：「界面缩放」`Slider size="2" min=90 max=110 step=5`，右侧等宽数字显示当前值（`tabular-nums`），键盘 ArrowRight 步进 5%。 |
| Text Field | https://www.radix-ui.com/themes/docs/components/text-field | `refs/ref-text-field.png` | `TextField.Root` 支持 `size`、左右 `TextField.Slot` 与嵌套按钮。复用：侧栏搜索框（左侧放大镜 Slot、有输入时右侧清除 IconButton），以及「默认工作区目录」「备份目录」两个文本设置；搜索框 `aria-label="搜索设置项"`。 |
| 不可达页面 | https://www.radix-ui.com/themes/docs/theme/scaling | — | 该路径返回 **404**，未作为依据。scaling 相关事实改由 Theme overview（`scaling="100%"`）与 Spacing 文档、安装包 CSS token 核对。 |

复用到页面的具体规则：`<Theme accentColor="indigo" grayColor="slate" radius="medium" scaling="100%" appearance={resolved}>`
（`appearance` 来自 `html[data-theme]`；外观页可实时改 accent / radius / scaling，保存后写入配置）。

- 标题栏 44px：左侧三个 10px 中性圆点（`--chrome-dot`，不用红黄绿，避免像某个具体系统）、20px 应用标记、
  产品名 + `/ 偏好设置`；右侧一个 `IconButton` 包在 `Tooltip` 里，带 `data-theme-toggle`。
- 侧栏 244px：搜索框（32px 高，`TextField size=2`）+ 6 行分类（行高约 34px，圆角 `--radius-3`，hover
  用 `--nav-hover`、选中用 `--nav-active`，选中行是中性灰底而非强调色）+ 底部版本脚注；英文小标注
  `General / Appearance / …` 用 11px muted。
- 内容：`Heading size=5` 20px + muted 描述；分组标题 12px/600；每组是 `Card variant="surface"`
  （实际表面在 `::before`：浅色 `--gray-surface #ffffffcc`，即 rgba(255,255,255,.7)）+ 行间 1px
  `--row-sep` 分隔线；行内左侧 13.5px 标题（weight 550）+ 12.5px 描述，右侧控件固定宽度
  （Select 140–180px、Slider 240px、TextField 260px、RadioCards 三列）。
- 底部 55px：左侧状态点（未保存为 `--accent-9` + `--accent-a4` 光晕）/ `CheckCircledIcon`，右侧
  恢复默认 / 取消 / 保存；保存后 toast 深色胶囊（深色主题下为浅色胶囊）。
- 移动端（≤860px）：标题栏 46px；侧栏变横向滚动分类条（搜索框占满整行、英文小标注隐藏、图标保留
  可被「显示分类图标」实时关闭）；设置行改为上下堆叠、控件占满整行；底部栏固定在窗口底部
  （内容区 `min-height:0` 内部滚动）；窗口去掉圆角与阴影贴满视口。

## 交互（全部真实可用，CDP 实测）

- 分类切换：6 个分类；切分类清空搜索并把内容区滚回顶部；搜索时侧栏只保留命中的分类。
- 搜索：`搜索设置` 同时匹配设置项标题、说明、分组、分类、选项标签、快捷键行与静态区块；
  有结果时内容区显示「搜索“…” + 找到 N 个设置项」并按「分类 · 分组」重排，无结果显示空状态与
  「清除搜索」；`Ctrl+K` / `Ctrl+F` 聚焦搜索，`Esc` 清空；`Ctrl+S` 保存，`Ctrl+Shift+L` 切主题，
  `Alt+R` 恢复默认（与「常用快捷键」页一致）。
- 草稿 / 保存 / 取消：所有表单写入 `draft`，底部显示差量计数；取消回滚到 `saved`；保存写入
  `localStorage["trellis:preferences-v1"]` 并提示；刷新后保留。外观页的 accent / radius / scaling
  与「减少动效 / 紧凑行高 / 显示分类图标」在草稿阶段即时预览，取消同样还原。
- 外观页「外观」三段控件（跟随系统 / 浅色 / 深色）与标题栏 toggle 操作同一状态；「跟随系统」监听
  `matchMedia('(prefers-color-scheme: dark)')` 变化。
- 存储：`Progress` 三条占用（文档 4.2 GB / 缓存 1.8 GB / 版本历史 0.6 GB），「清理缓存」把缓存归零、
  按钮禁用并 toast「已清理 1.8 GB 缓存」。
- 关于：产品信息 + 更新通道声明 +「自动下载更新」「匿名使用统计」；「导出配置…」实际生成
  `trellis-preferences.json` Blob 下载并 toast。
- 恢复默认：填入 DEFAULTS（保存前可取消），按钮在已为默认值时禁用。

## 库（全部 vendored，运行时零网络请求）

| 库 | 版本 / 来源 | 许可 | 本地路径 | 用法 |
| --- | --- | --- | --- | --- |
| **@radix-ui/themes** | 3.3.0（npm registry 2026-12-24 取；`@radix-ui/themes@3.3.0`） | MIT（`vendor/LICENSE-Radix-Themes.txt`） | `vendor/radix-themes.css`（上游 `styles.css` 原样 812667 字节，grep `http` 为 0 次，无远程 `@import`）、`vendor/app.bundle.js`（打包内含库） | 实际使用：`Theme`（appearance / accentColor / grayColor / radius / scaling）、`Card`（variant surface）、`Button`、`IconButton`、`TextField`（Root/Slot）、`Select`（Root/Trigger/Content/Item）、`Switch`、`SegmentedControl`（Root/Item）、`Slider`、`Checkbox`、`RadioCards`（Root/Item）、`Badge`、`Kbd`、`Progress`、`Tooltip`、`Flex`、`Text`、`Heading`。安装包内的 `--radius-*`、`--space-*`、`--font-size-*`、`--gray-*`、`--accent-*`、`--focus-*`、`--accent-a4`、`--accent-contrast` 等 token 直接被页面 CSS 引用。 |
| **react** | 18.3.1（npm） | MIT（`vendor/LICENSE-React.txt`） | 打进 `vendor/app.bundle.js` | `useState/useEffect/useMemo/useRef`；`createRoot` 挂载。 |
| **react-dom** | 18.3.1（npm） | MIT（`vendor/LICENSE-ReactDOM.txt`） | 打进 `vendor/app.bundle.js` | `createRoot`。 |
| **@radix-ui/react-icons** | 1.3.2（npm） | MIT（`vendor/LICENSE-Radix-Icons.txt`） | 打进 `vendor/app.bundle.js` | 分类图标（Gear / Desktop / Keyboard / Bell / Archive / InfoCircled）、搜索、清除、下载、清理、勾选、月亮/太阳等 15px 线性图标。 |
| **@fontsource/inter** | 5.3.2（npm） | SIL OFL 1.1（`vendor/fonts/LICENSE-Inter.txt`） | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2` | 通过 `index.html` 内联 `@font-face` 加载，`--default-font-family` 覆盖为 `'Inter', …`；`document.fonts.check('14px Inter')` → true。 |
| **esbuild** | 0.28.2（npm） | MIT（`vendor/LICENSE-esbuild.txt`） | 仅构建期使用，不在页面中 | 把 JSX + React + Radix Themes + Radix Icons 打成一个 IIFE。 |
| 自写代码 | — | — | `vendor/src/app.jsx`（应用源码，约 600 行） | 设置数据驱动、草稿/保存/取消、搜索、主题解析、快捷键、Toast、窗口布局与移动端适配。 |

**为什么是 IIFE 而不是 ESM**：页面必须能从 `file://` 直接打开；Chromium 对 `file://` 下裸 ES module
导入按 CORS 拦截（`origin 'null'`），而普通 `<script src>` 的 IIFE 不会。因此用 esbuild：

```bash
# 安装（与 vendor/build.sh 相同）
npm install --no-audit --no-fund @radix-ui/themes@3.3.0 react@18.3.1 react-dom@18.3.1 \
  @radix-ui/react-icons@1.3.2 esbuild@0.28.2
# 先复制源码进构建目录（否则从仓库路径解析不到 node_modules），再打包
cp vendor/src/app.jsx /tmp/radix-build/src/app.jsx
cd /tmp/radix-build
npx esbuild src/app.jsx --bundle --format=iife --minify --target=es2020 --jsx=automatic \
  --define:process.env.NODE_ENV='"production"' --legal-comments=eof \
  --outfile="/home/nite/dev/ui-style-atlas/cases/radix-themes/vendor/app.bundle.js"
# → 383.1kb（392268 字节）
```

`vendor/build.sh` 记录了同样的命令（会自动把 `src/app.jsx` 复制到临时目录）。
CSS 与字体是从已安装的 npm 包原样复制的（`styles.css`、`@fontsource/inter/files/*.woff2`），未做改写。

## 页面结构

```
#root
└─ Theme (.radix-themes .light|.dark .theme-root)     ← 全部组件 token 由库提供，随 appearance 翻转
   └─ .desk                                            ← 桌面底色（--desk-bg）
      └─ .app-window                                   ← 1180×820 浮动窗口：1px 边、12px 圆角、多层阴影
         ├─ header.titlebar                            ← 窗口点 / 应用标记 / Trellis · 偏好设置 / [data-theme-toggle]
         ├─ .win-body
         │  ├─ aside.sidebar                           ← 搜索 TextField / 6 个分类 nav / 版本脚注
         │  └─ main.content
         │     ├─ .content-head                        ← 分类名 + 描述（搜索时显示结果标题与清除）
         │     └─ .content-scroll                      ← 分组的 Card（variant=surface）+ setting-row
         ├─ footer.actionbar                           ← 状态 · 恢复默认 / 取消 / 保存
         └─ .toast                                     ← 操作反馈，2.6s 自动消失
```

设置项定义在 `app.jsx` 的 `FIELDS` 数组（28 个字段，`kind` 决定控件）；分类元数据在 `CATEGORIES`；
默认值在 `DEFAULTS`。搜索与渲染共用同一份定义，所以搜索结果是可操作的控件而不是只读列表。

## 主题（契约 + 实测）

- **契约**：`<html data-theme="light|dark">` 是唯一真源。`<head>` 内联脚本首屏前解析
  `localStorage["atlas-theme:radix-themes"]`，无效/缺失时用 `matchMedia('(prefers-color-scheme: dark)')`。
  CSS 用 `html[data-theme="dark"]` 选深色块，没有裸的 `prefers-color-scheme` 媒体查询。
- **一个可见的 toggle**：标题栏右侧的 `IconButton` 上带 `data-theme-toggle`，`aria-label` 在
  「切换到深色主题 / 切换到浅色主题」间更新（同时 `aria-pressed`），点一下即翻转并持久化。
- **两块配色**：页面自己的 chrome 角色全部只写在 `:root` 与 `html[data-theme="dark"]` 两个块里
  （`--desk-bg`、`--window-bg`、`--window-border`、`--window-shadow`、`--titlebar-bg`、`--titlebar-border`、
  `--chrome-dot`、`--sidebar-bg`、`--sidebar-border`、`--content-bg`、`--footer-bg`、`--footer-border`、
  `--nav-hover`、`--nav-active`、`--row-sep`、`--empty-bg`、`--toast-bg`、`--toast-fg`、`--toast-shadow`），
  组件规则只引用 `var(...)`，没有按主题复制的组件规则，也没有在组件规则里写 hex。
- **Radix 自身的切换**：Theme 的 `appearance` 来自同一 `theme` 状态；React effect 把 `html[data-theme]`
  与 `appearance` 同步设置，库在 `.radix-themes` 上加 `.dark` 类（实测 `class="radix-themes dark theme-root"`），
  其 `--gray-*`、`--accent-*` 等 token 随之翻转。Select 等 Portal 内容由库的 Theme 包裹，仍拿到同一外观。
- **System / Light / Dark**：外观页的三段控件写 `localStorage["atlas-theme-pref:radix-themes"]`；
  选择「跟随系统」时移除 `atlas-theme:radix-themes` 键并由 `matchMedia` 实时解析（首屏脚本会按当前系统
  重新解析），选择浅/深或点 toggle 时写入 `atlas-theme:radix-themes` 与 pref。
- **实测计算值（headless Chromium，file://）**：
  - 浅色：body `rgb(233, 233, 236)`（#E9E9EC）、窗口 `rgb(255, 255, 255)`、侧栏 `rgb(247, 247, 248)`、
    内容 `rgb(255, 255, 255)`、Card 表面 `::before` `rgba(255,255,255,0.7)`（`--gray-surface` = `#ffffffcc`）、
    标题 `rgb(28, 32, 36)`（#1C2024）、说明 `rgb(96, 100, 108)`（#60646C）、强调 `rgb(62, 99, 221)`
    （#3E63DD，`--accent-9: #3e63dd`）、分隔线 `rgba(0,0,0,.08)`。
  - 深色：body `rgb(11, 11, 13)`、窗口 `rgb(17, 17, 19)`、侧栏 `rgb(23, 23, 26)`、标题 `rgb(237, 238, 240)`、
    说明 `rgb(176, 180, 186)`、强调 `rgb(62, 99, 221)`（indigo 保持一致）；Theme 类名带 `dark`。
  - 尺寸：窗口 1180×820 @ (130,40)；侧栏 244；内容列 934；窗口圆角 12px；Card 圆角 8px；标题栏 44px；
    底部栏 55px；H1 20px；设置标题 13.5px；Inter 已加载。
- **各主题核对用的参考**：浅色 → getting-started / color / radius / typography / 各组件文档浅色截图；
  深色 → `refs/ref-dark-mode.png`（文档的 `appearance="dark"` 说明）与安装包 CSS 的 `.dark` token；
  `preview.png`、`preview-light.png`（1440×900 浅色「通用」）、`preview-dark.png`（1440×900 深色「通用」）、
  `preview-390.png`（390×844 浅色「通用」）。

## 截图

- `preview.png` — 1440×900 浅色主主题首屏（「通用」页，桌面侧栏 + 分组表单 + 底部栏）。
- `preview-light.png` — 同上的浅色版；`preview-dark.png` — 同一屏的深色版。
- `preview-390.png` — 390×844 浅色移动端首屏（分类横滚条 + 单列表单 + 贴底按钮栏）。
- `refs/state-light.png`、`refs/state-dark.png`（「外观」页深色）、`refs/state-appearance.png`（浅色「外观」）、
  `refs/state-search.png`（搜索「缓存」的结果）、`refs/state-unsaved.png`（修改 3 项后的未保存状态与可用保存按钮）。
- `refs/ref-*.png` — 11 张参考文档截图：getting-started、theme-overview、dark-mode、color、radius、typography、
  switch、select、segmented-control、slider、text-field（1440×900，2026-12-24）。

## 验收（CDP 实测，2026-12-24）

- **横向溢出**：1440 / 1280 / 1024 / 768 / 390 / 360 六档 `documentElement.scrollWidth === clientWidth`
  （依次 1440/1280/1024/768/390/360），`body.scrollWidth` 相同；内容区 `clientWidth` 与滚动宽度一致。
- **桌面**：窗口 1180×820、侧栏 244、底部栏 55；通用页 7 行/2 组；Card 圆角 8px。
- **移动端**：窗口 390×844 贴边、圆角 0；分类条竖排变横排（`nav` flexDirection row，`scrollWidth 462 >
  clientWidth 370`，仅分类条内部横滚）；设置行 `flex-direction: column`；`content-scroll` 可视高 650px、
  内容高 1078px（内部滚动）；底部栏 `y=791..844` 固定可见；搜索框 366×32；toggle 与三个窗口点均可见；
  刷新/切页后 `scrollWidth` 仍为 390。
- **搜索**：「缓存」→ 标题「搜索“缓存”」、文案「找到 3 个设置项」、侧栏只剩「存储」、分组
  「存储 · 本地数据 / 存储 · 存储占用」、3 行；清空后回到「通用」+ 6 个分类；「zzzz」→
  「没有找到匹配的设置项」+ 空状态 + 侧栏「没有匹配的分类」。
- **草稿流**：切换开关 → 「有 1 项未保存的更改」，取消/保存按钮启用；取消 → 回到「所有更改已保存」、
  开关回 true、toast「已撤销未保存的更改」；再改后保存 → toast「已保存 1 项更改」、
  `trellis:preferences-v1` 写入；刷新后 `aria-checked=false` 仍保持。
- **外观预览**：强调色选「青绿」→ `.app-mark` 背景 `rgb(18, 165, 148)`、`--accent-9: #12a594`，
  取消 → 回到 `rgb(62, 99, 221)`；圆角选「大」→ 窗口 18px / 卡片 12px，取消还原；缩放键盘步进
  100% → 105% 且标题 13.5px → 14.175px。
- **主题**：点 toggle → `data-theme=dark`、body `rgb(11,11,13)`、窗口 `rgb(17,17,19)`、标题
  `rgb(237,238,240)`、`atlas-theme:radix-themes=dark`，刷新后仍 dark；再点回 light；分段「深色」同样
  立即切换；「跟随系统」时 pref=system、`atlas-theme` 键被移除，模拟 `prefers-color-scheme: dark`
  → dark、改回 light → light。
- **存储 / 关于**：占用 4.2 / 1.8 / 0.6 GB → 清理后 0.0 GB、按钮禁用、toast「已清理 1.8 GB 缓存」；
  关于显示「Trellis 已是最新」与 `版本 1.4.0 · build 2026.12.24`；导出 → toast
  「已导出 trellis-preferences.json」。
- **快捷键**：`Ctrl+K` 聚焦搜索（activeElement 为 INPUT，placeholder「搜索设置」）；`Esc` 清空；
  `Ctrl+S` 保存并 toast。
- **资源 / 控制台**：全部 0 个 console error、0 个 failed request；文档只加载 1 个本地脚本
  `vendor/app.bundle.js` + 内联脚本，2 个样式表（`vendor/radix-themes.css` + 内联 style）；无外部
  `<script>/<link>/@font-face` 网络请求；样式文件无远程 `@import`。
- **共享校验**：`node /tmp/atlas-tools/verify.mjs radix-themes` → `ok radix-themes`（六档宽度、
  `prefers-color-scheme` light/dark 选择、toggle 翻转与刷新持久化、必需文件齐全）。

## 未验证 / 降级项

- `https://www.radix-ui.com/themes/docs/theme/scaling` 为 404；scaling 依据改取自 Theme overview、
  Spacing 文档和安装包 CSS（见上表）。
- 「导出配置…」生成 Blob 并触发 `<a download>`，headless 下未断言落盘文件内容（已验证点击后的 toast
  与导出逻辑）；真实浏览器的下载行为未逐字节核对。
- 系统主题切换用 CDP `Emulation.setEmulatedMedia` 模拟，未在实际 OS 上切换系统外观。
- Spacing 文档只抓取文本，未截图（其余 11 个参考页均有截图）。
- 移动端触摸滚动/手势未单独模拟（布局、内部滚动与底部栏位置由 CDP 指标验证）。

## 可调分栏（2026-12-25）

桌面分栏可调：设置窗口侧栏宽度（`--sidebar-w`，180px–40%）；分隔条由页面脚本贴在侧栏右缘，≤860px 顶部横向分类布局时隐藏。持久化键 `atlas-split:radix-themes`。
