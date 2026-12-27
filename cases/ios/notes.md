# iOS Liquid Glass — case notes

Case directory: `ui-style-atlas/cases/ios/`. Fictional product: **Tempo 音乐**（一个包含主页、资料库、搜索、广播与设置的页面应用）。页面不包含 Apple 的素材、Logo、SF Symbols 或文案；封面是自绘 SVG，壁纸由页面脚本生成 SVG data URL 后作为静态 `<img>` 渲染。

上一版此案例用 Framework7 8.3.4 复刻旧版 Apple HIG（分组 inset 列表、白色圆角卡、`#007AFF` 蓝色链接）。iOS 26 起 Apple 的 HIG 视觉语言改为 Liquid Glass，因此本案例改为用 **glisse 1.0.2**（Apple Liquid Glass 的 React 组件实现）重建，展示悬浮玻璃导航/控件层与普通材质内容层的分层；旧的 `vendor/framework7/` 与 `vendor/framework7-icons/` 已移除。

2026-12-28 做了两项改造（库仍为 glisse 1.0.2，未更换）：

1. **展示方式**：去掉两台 375×812 手机设备模型（外框、状态栏、Home Indicator），改成一个全宽、响应式的 Tempo 页面应用：玻璃顶栏、可滚动内容区、桌面右侧“正在播放 / 接下来播放”栏、底部迷你播放器与 5 项 TabBar，设置成为应用内第 5 个视图。
2. **动画性能**：壁纸与四个解剖舞台背景由实时 canvas 改为运行时生成并缓存的 SVG data URL 静态图；内容层（`.material-panel`、`.chip`、`.anatomy-card`）移除 `backdrop-filter`，页面作者样式的实时背景模糊只保留站点顶栏与广播直播徽标。headless Chromium 实测空闲与打开 Sheet 时的 WebGL 纹理上传从每帧一次降为 0，空闲帧率约 15 → 57 fps，Sheet 动画约 15–17 → 53 fps（详见“性能优化”小节）。

## 参考核对（2026-12-27；2026-12-28 复核）

| 来源 | 查看方式 | 实际观察与复用 |
| --- | --- | --- |
| Apple HIG · Materials — https://developer.apple.com/design/human-interface-guidelines/materials | 页面截图 `refs/ref-apple-hig-materials.png`；同时读取 Markdown 版（`https://developer.apple.com/design/human-interface-guidelines/materials.md`） | Liquid Glass 是“controls and navigation elements”的独立功能层，浮在内容层之上；分 `regular`（随背景明暗变深/变浅）与 `clear`（用于照片/视频等视觉丰富背景，必要时加 35% 暗化层）两种变体；**不要把 Liquid Glass 用在内容层**，内容层用 standard materials（blur / vibrancy 等）；Liquid Glass 效果要克制。驱动本案例：玻璃只给顶栏工具栏、Tab Bar、迷你播放器、右侧栏“打开播放面板”按钮、Sheet 内控件、开关/滑块/分段控件/搜索框与玻璃按钮；歌曲列表、专辑网格、设置分组卡使用主题化半透明普通材质 + 发丝分隔线，不用 `Glass`。为降低实时模糊开销，内容材质卡使用半透明底色与高光边、不叠 `backdrop-filter`。 |
| Apple HIG · Tab bars — https://developer.apple.com/design/human-interface-guidelines/tab-bars | 页面截图 `refs/ref-apple-hig-tab-bars.png`；读取 Markdown 版 | Tab bar 漂浮在内容底部，选中项有独立的透镜/不透明外观，未选中项更透明；音乐 App 的 MiniPlayer 可以作为附件排在 Tab Bar 上方；Tab 标签保持单词、简短。驱动本案例：5 个 Tab（主页 / 资料库 / 搜索 / 广播 / 设置）的贴底玻璃 `TabBar`，上方另起一行玻璃迷你播放器 + 圆形播放按钮；设置直接作为应用内视图，不再单做一台设置手机。 |
| Apple HIG · Toolbars — https://developer.apple.com/design/human-interface-guidelines/toolbars | 页面截图 `refs/ref-apple-hig-toolbars.png`；读取 Markdown 版 | 工具栏把操作按功能/频率分组到若干块玻璃上；顶部常用圆形图标按钮；分组尽量少（一般不超过 3 组）；圆角与工具栏同心；不要过度使用背景和染色。驱动本案例：`Toolbar` 里一组胶囊玻璃按钮（搜索、打开播放面板）+ 账户 `Menu` 触发器；资料库视图额外显示“资料库选项” `Menu`；所有 `Menu` 设为 `align="end"`，保持 40px 圆形玻璃触发器。 |
| Apple HIG · Sheets — https://developer.apple.com/design/human-interface-guidelines/sheets | 页面截图 `refs/ref-apple-hig-sheets.png`；读取 Markdown 版 | Sheet 从底边滑出，用于与当前上下文密切相关的限定任务；可拖拽/点遮罩关闭，四角圆润。驱动本案例：Now Playing 用 glisse `Sheet`（默认 580px 浮层宽、36px 圆角、可拖拽，支持 Esc / 遮罩 / 页内关闭按钮），桌面两栏、390px 下为 374px 宽单列。 |
| glisse 文档首页 — https://glisse.kelvinzhang.ca/ | 无头 Chromium 截图 `refs/ref-glisse-docs-home.png` | 页面标题显示 Glisse 1.0.2；首屏演示就是带折射的玻璃 Tab Bar / 控件浮在彩色壁纸上；侧栏列出全部组件与 Theming。作为组件 API 与视觉基准，并确认 1.0.2 文档站可直接访问。 |
| glisse · Tab Bar — https://glisse.kelvinzhang.ca/docs/components/tab-bar | 截图 `refs/ref-glisse-tab-bar.png` | “A row of tabs on glass whose selection lifts into a lens while held.” 预览是一排 3 个 Tab 的玻璃条，选中项带透镜抬起，浮在橙红壁纸上。复用真实 `TabBar` 与选中透镜动效。 |
| glisse · Toolbar — https://glisse.kelvinzhang.ca/docs/components/toolbar | 截图 `refs/ref-glisse-toolbar.png` | 工具栏由若干“成组的按钮胶囊 + 插槽”组成，玻璃组高度 36px；图标按钮无边框。复用 `Toolbar` 插槽放置搜索/播放面板按钮组与 `Menu` 触发器（菜单触发器为 40px 玻璃圆按钮）。 |
| glisse · Sheet — https://glisse.kelvinzhang.ca/docs/components/sheet | 截图 `refs/ref-glisse-sheet.png` | Sheet 是玻璃面板，可从底边拖起、按 snap points 停留或下拉关闭；面板顶部有 grabber；关闭按钮和标题栏为可选项。复用 `Sheet` 的 open/onOpenChange 与 grabber，页内自绘中文关闭按钮。 |
| glisse · Switch / Slider / Segmented Control — https://glisse.kelvinzhang.ca/docs/components/switch · /slider · /segmented-control | 截图 `refs/ref-glisse-switch.png`、`refs/ref-glisse-slider.png`、`refs/ref-glisse-segmented-control.png` | Switch 拇指按下时抬成清玻璃透镜并沿轨道折射；Slider 拇指拖动时放大下方轨道；Segmented Control 选中项在透镜下移动。复用真实 `Switch`、`Slider`、`SegmentedControl` 搭建设置视图与“四个关键细节”演示。 |
| glisse · GitHub — https://github.com/0kzh/glisse | 读取 README 与仓库源码（克隆到本机临时目录检查 `package.json`、`src/`、`site/`、`skills/`；2026-12-28 复读 `src/internal/optics.ts`、`src/styles.css`、`src/tab-bar.tsx`）；npm registry 元数据 | MIT 协议；`package.json` 版本 1.0.2；npm 上最新 1.0.2 发布于 2026-12-01（此前 0.1.0–1.0.1 迭代至 1.0.0 于 2026-11-29，仓库近期仍有提交、2.7k stars）；peer 依赖仅 `react` / `react-dom >= 18`，dist 约 356KB JS + 112KB CSS；支持 `data-theme` 强制明暗、`data-glisse-backdrop` 标记背景折射、`--lg-*` 主题变量，并内置 reduced-transparency / contrast / motion 处理。2026-12-28 源码核对发现对 `canvas[data-glisse-backdrop]` 默认每帧视为变化，驱动壁纸改用静态 `<img>`。驱动采用：锁定 `glisse@1.0.2`。 |
| Apple · iOS — https://www.apple.com/ios/ | 截图 `refs/ref-apple-ios.png` | 2026-12 页面展示的是 iOS 27 与 Siri AI 的深色营销画面，页面要点中仍列有 “Design & Liquid Glass”；它只用来确认 Liquid Glass 仍是当前 iOS 的设计语言（因此页面 H1 不把版本号写死为 26，卡片描述写“iOS 26 起”），不用作 UI 样式基准。 |

### 观察到的风格特征 → 案例实现

- **玻璃只属于导航与控制层**：玻璃控件全部由 glisse 提供——顶栏工具栏的按钮组与账户/资料库菜单触发器、迷你播放器 `Glass`、圆形播放 `Button`、5 项 `TabBar`、右侧栏“打开播放面板”填充按钮、设置视图的 3 个 `Switch`（飞行模式、个人热点、专注模式）、外观 `SegmentedControl`、亮度 `Slider`，四个解剖演示区的 `TabBar` / `Switch` + `Slider` / `SegmentedControl` / 填充 `Button`，以及打开后的 `Sheet` 与其内部按钮/菜单。内容层（歌曲行、专辑格、电台卡、设置分组卡、账户卡、右栏卡片）全部是自写 `.material-panel`：主题化的半透明底色 + 0.5px 高光边 + 24px 圆角 + 柔和投影，**不叠 `backdrop-filter`**；行分隔线从文字左缘缩进，与 HIG standard material 的克制层级一致。页面作者样式的实时背景模糊仅保留 `.site-header`（站点顶栏）与 `.radio-live`（广播直播徽标）；glisse 自身控件内部的折射/模糊层属于库实现，不额外叠加。
- **折射 / 透镜 / 高光描边**：由 glisse 自己计算（SVG/WebGL 实时背景透镜、边缘提亮、按压拉伸和弹簧回弹），页面不手写 `backdrop-filter` 模拟玻璃控件。应用壁纸（music / settings 两套调色板）与四个解剖演示背景（sunset / meadow / indigo / dusk）共 5 张背景，全部由 `src/App.jsx` 的 `backdropImage(name, w, h)` 生成并缓存在 `BACKDROP_URLS`，渲染为带 `data-glisse-backdrop=""` 的静态 `<img>`（`data:image/svg+xml`），不再使用 canvas。`--lg-fill`、`--lg-on` 映射到页面主题 token（浅色 `#007AFF` / `#34C759`，深色 `#0A84FF` / `#30D158`），其余 `--lg-*` 使用库默认值；`html[data-theme]` 直接驱动 glisse 的明暗 token。库自带的减弱透明度、增强对比和减弱动效处理未额外覆写；案例自己的均衡器动画与直播红点动画在 `prefers-reduced-motion` 下被关闭。
- **胶囊与同心圆角**：没有覆写 glisse 控件高度（28 / 32 / 40px 体系、默认按钮 40px、Tab Bar 32px 标签高 + 4px 内边距、Sheet 默认 36px 圆角）；应用不再缩放整机，`ScrollArea`、按钮、TabBar 按页面尺寸原生排布。应用容器圆角 32px，内容卡 24px、专辑封面 22px、设置图标块 30px 圆角方块；窄屏 5 项 TabBar 通过 `--lg-tab-width: min(72px, calc((100vw - 66px) / 5))` 保持不溢出。
- **字体与强调色**：字体栈 `-apple-system, SF Pro Text/Display, Inter, PingFang SC, …`；Linux 截图走本地 Inter 400–700。`#007AFF` / `#0A84FF` 只用于操作、链接、选中项与滑块填充；`#34C759` / `#30D158` 只用于 Switch 开启态；彩色仅出现在封面、壁纸、设置图标块、播放按钮与品牌标上。
- **内容层控件仍用真组件**：`SearchField`、`Slider`、`Switch`、`SegmentedControl`、`Menu`、`Button`、`Sheet` 都直接来自 glisse；自写的只有内容行/卡片、应用外壳与右侧栏、文字排版、封面与 SVG 背景生成、页面站点外壳。

## 主题（浅色 + 深色）

- **主题契约**：`<html lang="zh-CN" data-theme="light">` 是唯一真源；`<head>` 内联脚本先读 `localStorage["atlas-theme:ios"]`，否则读 `matchMedia('(prefers-color-scheme: dark)')`，首帧前写入 `data-theme`。页头右侧有一个带 `data-theme-toggle` 的圆形按钮（中文 `aria-label` 为“切换到深色/浅色模式”，`aria-pressed` 反映当前状态），点击切换 `data-theme`、写回 `localStorage` 并更新 `meta[name="theme-color"]`。设置视图的“外观”分段控件与账户菜单的“切换到浅色/深色外观”也调用同一 `setTheme`/`toggleTheme`，切换同一个 `html[data-theme]` 与存储键，不产生第二套状态。
- **单一 token 集**：`vendor/styles.css` 在 `:root` 定义浅色角色，在 `html[data-theme="dark"]` 重新声明同一组变量；组件规则只使用 `var(--…)`。角色包括页面/文字（`--bg`、`--surface`、`--surface-glass`、`--text*`、`--muted`、`--accent`、`--green`、`--red`、`--sep`、`--hairline`、`--chrome-bg`、`--page-glow-*`）、应用表面（`--app-ink`、`--app-muted`、`--app-veil`、`--app-material`、`--app-material-edge`、`--app-card-shadow`、`--app-row-sep`、`--row-press`）以及 glisse 的 `--lg-fill` / `--lg-on`（引用 `--accent` / `--green`）。旧的 `--phone-*`、`--frame-*`、`--home-indicator` 已随手机框移除。封面、壁纸、应用图标块和页面级 token 色块在两套主题下保持相同；页面背景光晕、卡片、文字、应用遮罩和玻璃 tint 翻转。
- **浅色（主主题）**：页面底 `#F2F2F7` 加很轻的蓝/粉径向光晕，玻璃芯片与卡片使用半透明白；应用壁纸叠浅色 veil（顶部 36%、中部 16–18%、底部 38%），深色墨字 `--app-ink: #131318`；系统蓝 `#007AFF`、系统绿 `#34C759`；材质卡为 66% 白的半透明层（`rgba(252,252,255,.66)`），不再实时模糊，壁纸图加 `filter: saturate(1.2)`。
- **深色**：页面底 `#000000` 加蓝/紫径向光晕；表面 `#1C1C1E` / `#2C2C2E`；玻璃芯片/卡片深色半透明；应用壁纸同一幅画叠深色 veil（顶部 42%、中部 34%、底部 48%），文字翻白；系统蓝 `#0A84FF`、系统绿 `#30D158`；材质卡为 `rgba(26,26,36,.66)`；Sheet 与菜单由 glisse 的 `[data-theme="dark"]` token 自动变深。两套应用壁纸调色板与四个解剖舞台背景在两种主题下都保留相同的构图与高光色带，只靠页面 token 翻转前景。
- **两套主题的参考依据**：浅色与深色都对照了 Apple HIG Materials 中 regular 玻璃“在深色背景上显得更深、在浅色背景上显得更亮”的描述，以及 glisse 文档中 `data-theme="light|dark"` 与主题变量的说明；glisse 文档站截图是浅色界面（页面右上提供明暗切换圆点），因此深色状态用实际截图 `preview-dark.png`、`refs/state-now-playing-dark.png` 与计算值验证：`body` 背景 `rgb(242,242,247)` → `rgb(0,0,0)`，`--accent` / `--lg-fill` `#007aff` → `#0a84ff`，`--lg-on` `#34c759` → `#30d158`；切换后写入 `atlas-theme:ios` 且刷新后保持。

## 库与资源（全部在本地 vendor/，离线可用）

| 资源 | 版本 / 协议 | 本地位置与说明 |
| --- | --- | --- |
| glisse | 1.0.2 · MIT | 通过 npm 安装 `glisse@1.0.2`，由 esbuild 打进 `vendor/app.js`（约 475KB IIFE，含 React 运行时与样式注入）。`import { ... } from "glisse"` 会一次性把库自带 CSS 注入 `<head>` 最前面；页面样式在 `vendor/styles.css` 中覆盖。许可：`vendor/licenses/glisse-LICENSE.txt`。 |
| React / React DOM / scheduler | 19.3.1 / 19.3.1 / 0.28.0 · MIT | glisse 的 peer 依赖；打进 `vendor/app.js`。许可：`vendor/licenses/react-LICENSE.txt`、`react-dom-LICENSE.txt`、`scheduler-LICENSE.txt`。 |
| lucide-react | 1.96.0 · ISC | 所有图标（品牌标、工具栏、播放控制、Tab 图标、设置图标块、页面小图标）均来自 Lucide React，未手写 UI 图标；打进 `vendor/app.js`。许可：`vendor/licenses/lucide-react-LICENSE.txt`。 |
| esbuild | 0.28.2 · MIT | 仅开发期构建工具（`src/build.mjs`），不随页面发布。 |
| Inter | 5.2.5 · OFL 1.1 | `vendor/inter/inter-latin-{400,500,600,700}-normal.woff2`（沿用上一版案例文件，原下载自 jsDelivr `@fontsource/inter@5.2.5`）；许可：`vendor/inter/OFL.txt`。 |
| 自绘素材 | — | `assets/cover-night-flight.svg`、`cover-dawn-sea.svg`、`cover-glass-garden.svg`、`cover-city-bloom.svg`、`cover-slow-train.svg`（虚构专辑封面）；应用壁纸（music / settings）与解剖演示背景（sunset / meadow / indigo / dusk）由 `src/App.jsx` 的 `backdropImage()` 生成 SVG data URL；favicon 为 `index.html` 里的 data-URI SVG。 |

构建方式（查看不需要构建）：`cd cases/ios && npm install && node src/build.mjs`，会重新生成 `vendor/app.js`。运行期只请求 12 个本地相对路径文件：`index.html`、`vendor/styles.css`、`vendor/app.js`、4 个 Inter woff2、5 个封面 SVG，全部 `file://` 可读、无外部网络请求。页面需要 JavaScript 渲染（React 通过 `vendor/app.js` 挂载到 `#root`）。每张壁纸是代码生成的 `data:` URL，不计入网络请求。

选择 glisse 的原因：iOS 26 的 HIG 已进入 Liquid Glass 阶段，旧版 Framework7 主题提供的是 iOS 13–18 的分组列表外观；glisse 是活跃维护、MIT 许可、只有 React 两个 peer 依赖的专用 Liquid Glass 组件库，内置真实折射/透镜与完整控件，符合仓库“优先用成熟外部库、不要手写已有能力”的规则。React 绑定因此写入 `index.html` 的 `fw: "React"`，卡片显示“强绑定 React”，README 的 React 绑定列表也已同步。

## 页面结构

1. **页头**：粘性半透明站点头（`backdrop-filter: saturate(1.8) blur(20px)` + 发丝线）：Tempo 品牌标、`UI 风格图鉴 · iOS / Liquid Glass`、锚点“风格解剖 / 组件清单”、圆形 `[data-theme-toggle]`、蓝色胶囊“开始体验”。
2. **Hero**：左侧 eyebrow（UI 风格图鉴 · Case 06 · 应用与后台）、H1 `iOS / Liquid Glass`、中文导语（Tempo 音乐按 Apple HIG 的 Liquid Glass 分层）、操作按钮（查看风格解剖、glisse 文档、Apple HIG · Materials）；右侧 4 条特性行（Lucide 图标 + 彩色圆角图标块：玻璃工具栏与 Tab Bar / 可拖拽 Sheet 与透镜控件 / 分组设置与标准材质 / 折射高光与自适应明暗）与 Token 芯片（`#007AFF`、`#34C759`、胶囊 + 36px Sheet 圆角、rgba 玻璃高光、SF Pro → Inter）。不再有手机设备框。
3. **Tempo 页面应用**（`.tempo-app`，1440×900 下 1200×560，页面级圆角 32px + `overflow: hidden`）：
   - **壁纸与遮罩**：`<img class="app-wallpaper" data-glisse-backdrop="">`（1440×900 SVG data URL）+ `.app-veil`；非设置 tab 用 music 调色板，设置 tab 切到 settings 调色板，壁纸源变化后 glisse 玻璃重新取景折射。
   - **顶栏**：左侧品牌标 + Tempo + “音乐”标签；右侧 `Toolbar`——一组玻璃按钮（搜索、打开播放面板）与账户 `Menu`（林知夏 · Tempo 账户 / 切换到浅色或深色外观 / 设置），资料库 tab 时额外出现“资料库选项” `Menu`（按最近添加排序 / 按名称排序 / 新建播放列表）；两个 `Menu` 均为 `align="end"`。
   - **内容区**：glisse `ScrollArea`（`bar={0}`、`foot={132}`，滚动条隐藏，底部留出 dock 高度），切换 tab 时滚动复位；内容从底部 dock 下滚过并受 glisse 边缘柔化。
   - **主页**：问候“下午好，知夏”、最近播放横向封面轨（5 张封面，点击播放）、为你推荐 2×2 混音卡。
   - **资料库**：大标题“资料库”、玻璃 `SegmentedControl`（歌曲/专辑/艺人）；歌曲为普通材质行列表（当前曲目强调色标题 + 均衡器，点击播放），专辑 2 列网格，艺人圆形头像行。
   - **搜索**：玻璃 `SearchField`、热门搜索玻璃小按钮、曲风卡片、结果列表、无结果空态与“清除搜索”。
   - **广播**：Tempo One 大卡（封面 + `.radio-live` 直播徽标 + 玻璃播放圆钮）、其余电台普通材质行。
   - **设置**：账户卡 + 两栏分组网格（`≤720px` 折成单列）——左栏“网络与连接”（飞行模式 `Switch`、无线局域网/蜂窝网络值、个人热点 `Switch` + 组尾总结）与“通知与专注”（通知、声音与触感、专注模式 `Switch`、屏幕使用时间）；右栏“显示与亮度”（外观 `SegmentedControl` 联动站点主题、亮度 `Slider` + 百分比）与“通用”（关于本机、软件更新、存储空间）。
   - **右侧栏**（`.app-aside`，`≥981px` 显示，宽 300px，`≤1180px` 为 272px）：Now Playing 材质卡（正在播放、均衡器、封面、标题/艺人·专辑、进度条与时间、`打开播放面板` 填充玻璃按钮）+ “接下来播放”队列卡（3 首，点击播放）。
   - **底部 dock**（`.app-dock`）：左侧玻璃迷你播放器（封面、标题/艺人、`EqIndicator`，点击或 Enter/Space 打开 Sheet）+ 圆形播放/暂停玻璃按钮；右侧 5 项玻璃 `TabBar`（主页 / 资料库 / 搜索 / 广播 / 设置）。`≤720px` 改为纵向两行（迷你播放器行在上、TabBar 在下）。
4. **Now Playing Sheet**（页面级 glisse `Sheet`，`<dialog>` 顶层）：grabber、可拖拽、Esc/遮罩/右上关闭按钮关闭；内容顶部“正在播放”+ 收藏 `Button`（心形变红并 `aria-pressed`）+ `Menu`（添加到播放列表 / 分享歌曲 / 查看专辑）+ 关闭 `Button`；封面、标题/艺人·专辑、进度 `Slider` 与已播/剩余时间、随机/上一首/填充蓝播放暂停/下一首/循环按钮（激活时 `tint` 变强调蓝并 `aria-pressed`）、音量 `Slider`、输出设备行。≥720px 视口为 200px 封面 + 右侧详情两栏，窄屏改为堆叠（240px 封面居中）。
5. **“四个关键细节”**：四张卡片各带 150px 高的 `MiniStage`（静态 SVG `<img data-glisse-backdrop>` 背景）与真实、可交互的 glisse 控件——`TabBar`（3 个 Tab）、`Switch` + `Slider`、`SegmentedControl`（歌曲/专辑/艺人）、填充 `Button`“打开正在播放”（点击打开 Sheet）；下方文案对应 HIG 的悬浮栏、透镜控件、同心圆角与 Sheet 分层；底部“实现栈”芯片列出 glisse 1.0.2 · MIT、React 19.3.1、Lucide Icons、Inter（SF Pro 回退）与本地 vendor 离线说明。
6. **页脚**：案例声明 + 推荐把本页 `index.html` 与 `notes.md` 连同 Prompt 一起交给 Agent 的使用提示，以及 HIG Materials / Tab bars / Toolbars / glisse GitHub 参考链接。

响应式：≥1181px 双栏 Hero（文案 + 特性/token），应用两栏（内容 + 300px 右侧栏）；≤1180px 右侧栏缩到 272px、解剖卡 2 列；≤980px Hero 单列、右侧栏隐藏、应用高 `clamp(560px, 66vh, 640px)`、解剖标题纵排；≤720px 隐藏导航链接与品牌副标题、隐藏 Hero 右侧特性/Token 块、应用高 640px、dock 上下两行、设置折成单列；≤520px 应用高 620px、圆角 24px、缩小标题与行间距；≤380px 应用高 600px。应用高度在 1440×900 下为 560px（`clamp(560px, calc(100vh - 360px), 680px)`），确保首屏能看到完整 dock。

## 性能优化（2026-12-28）

**根因（读 glisse 1.0.2 源码）**：`src/internal/optics.ts` 把带 `data-glisse-backdrop` 的 `<canvas>` 当作每帧变化的实时画面源——`showing()` 令其每帧都被视为 dirty，`refresh()` 每帧对整张壁纸执行 `texImage2D` + `generateMipmap`，每个玻璃透镜都会重绘并 `drawImage(on.canvas)` 回读；<img>标记背景只在加载或尺寸变化时上传一次纹理，玻璃仅在移动/出现/背景变化时重绘。旧版手机框里的 canvas 壁纸因此让空闲页面也持续跑 WebGL 纹理上传。同时旧版内容材质卡、芯片与解剖卡都叠了 `backdrop-filter`，在玻璃控件之外又增加了实时模糊层。

**改动（全部在页面层，glisse 1.0.2 未改）**：

1. **背景静态图化**：新增 `backdropImage(name, w, h)` 生成带渐变底、径向光斑与高光带的 SVG data URL（`BACKDROP_URLS` 按 name+尺寸缓存），渲染为 `<img data-glisse-backdrop="">`；应用壁纸 + 四个解剖舞台共 5 张。不使用 `assets/*.svg` 相对路径，是因为 `file://` 下 WebGL 纹理上传跨源失败（原型实测相对路径时 `data-drawn="whole"` 为 0/8，data URL 时为 8/8，且无网络请求）。
2. **减少实时模糊**：移除 `.material-panel`、`.chip`、`.anatomy-card` 的 `backdrop-filter`；页面作者样式仅保留 `.site-header` 与 `.radio-live` 的模糊，材质卡改用 66% 不透明度的主题色底 + 高光边，壁纸 `filter: saturate(1.2)` 保持色彩层次。
3. **布局调整**：从两台缩放的手机框改为单个 1200×560 页面应用，去掉 `transform: scale()` 设备缩放层；设置改为应用内视图、桌面右侧栏承担正在播放/队列（窄屏直接隐藏，由 dock 与 Sheet 承担）。

**实测对比**（同一机器、Chromium 159.0.8154.58 headless，默认软件渲染参数 `--no-sandbox`，1440×900 浅色，`file://`；脚本预热 2.2s 后测 2s 空闲，再打开 Sheet 测 1.6s；统计 WebGL2 `texImage2D` / `generateMipmap` / `drawArrays` 与 `requestAnimationFrame` 调用）：

| 指标（两次运行） | 优化前（main 手机框 + canvas） | 优化后（本分支） |
| --- | --- | --- |
| 空闲 2s 帧率 | 14.7 / 15.6 fps | 58.1 / 57.1 fps |
| 空闲 2s `texImage2D` + `generateMipmap` | 58 + 58 / 62 + 62 | 0 / 0 |
| 空闲 2s `drawArrays` | 203 / 217 | 0 / 0 |
| 打开 Sheet 后 1.6s 动画帧率 | 14.6 / 17.2 fps | 53.6 / 53.2 fps |
| 打开 Sheet 后 1.6s `texImage2D` + `generateMipmap` | 46 + 46 / 56 + 56 | 0 / 0 |
| 打开 Sheet 后 1.6s `drawArrays` | 161 / 196 | 8 / 8 |
| 打开 Sheet 动画最大帧间隔 | ~117 / 100 ms | ~33 / 50 ms |

这些数字来自软件渲染的 headless Chromium，绝对值不代表真实 GPU 设备，只用于同机前后相对比较；关键结论是空闲时纹理上传与 WebGL 绘制归零、Sheet 打开时只上传一次/少量重绘。

## 交互（全部为真实行为）

- **播放**：曲目行/专辑/艺人/主页封面/推荐卡/电台卡/右侧队列点击更新当前曲目并播放；Sheet 与迷你播放器、右侧 Now Playing 栏共享状态；播放中每秒推进进度，到曲末自动切下一首（循环开启则从头）；随机开启时下一首随机；上一首在已播放 >3 秒时回到开头，否则切上一首；进度 `Slider` 可拖动/键盘调；音量 `Slider` 可调；收藏按曲目逐一记忆；随机/循环按钮切换 `aria-pressed` 与蓝色 tint。
- **Now Playing Sheet**：迷你播放器胶囊点击或 Enter/Space、工具栏“打开播放面板”按钮、右侧栏“打开播放面板”、解剖区“打开正在播放”按钮均可打开；Esc、点击遮罩、右上关闭按钮均可关闭；打开时焦点进入对话框；Sheet 内 `Menu` 可展开并在选择后留在 Sheet 内（Esc 先关菜单再关 Sheet）。
- **Tab 与资料库**：5 个 Tab（主页/资料库/搜索/广播/设置）切换视图并复位滚动，默认 tab 为主页；资料库 `SegmentedControl` 在歌曲/专辑/艺人视图间切换；`资料库选项` `Menu` 的“按名称排序”/“按最近添加排序”改变歌曲顺序；`账户` `Menu` 的“切换到浅色/深色外观”联动主题，“设置”跳转到设置视图；工具栏“搜索”直接切到搜索视图。
- **搜索**：`SearchField` 实时按歌名/艺人/专辑/曲风过滤（大小写不敏感）；清除按钮/无结果页“清除搜索”复位；热门搜索芯片与曲风卡片直接填入查询词。
- **设置**：设置作为应用内视图，切换时壁纸换为 settings 调色板并重新做玻璃折射；飞行模式开启时关闭并禁用个人热点 `Switch`，无线局域网/蜂窝网络显示“已关闭”，组尾总结同步更新；关闭飞行模式后热点 `Switch` 恢复可用（保持关闭，需手动重新开启）；专注模式 `Switch` 直接切换；外观 `SegmentedControl` 切换站点明暗主题并持久化；亮度 `Slider` 更新百分比；内容滚动时从底部 dock 下方穿过并留出底部滚动余量。
- **主题**：页头 `[data-theme-toggle]`、账户菜单与设置外观均可切换 `html[data-theme]`，写 `localStorage["atlas-theme:ios"]`，刷新后保持。
- **解剖演示**：`TabBar` 可切换选中项、`Switch`/`Slider` 可操作、`SegmentedControl` 可切换、填充 `Button` 打开 Sheet；这些演示中玻璃直接压在标记的静态 SVG 舞台上，折射在支持的浏览器中跨浏览器成立。

## 验收结果（2026-12-28）

环境：Chromium 159.0.8154.58 headless（`playwright-core` 1.66.1，`--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`），`file://` 直接打开。

- **截图**（`file` 校验尺寸）：`preview.png` 与 `preview-light.png` 均为 1440×900、内容相同（md5 一致），浅色首屏；`preview-dark.png` 1440×900 深色；`preview-390.png` 390×844 浅色；`refs/state-now-playing.png`、`refs/state-now-playing-dark.png`、`refs/state-menu.png`、`refs/state-search.png`、`refs/state-settings.png`、`refs/state-settings-airplane.png` 为 1440×900；`refs/state-mobile-app.png`、`refs/state-mobile-sheet.png` 为 390×844。
- **横向溢出**：1440 / 1280 / 1024 / 768 / 390 / 360 / 320 宽度下 `documentElement.scrollWidth === innerWidth`；排除 glisse 为透镜滤镜留出的 `.lg-tab-labels` 负边距层、`.lg-scroll-view` 内部与菜单浮层后，逐元素越界数为 0；应用宽依次 1200 / 1200 / 960 / 704 / 350 / 320 / 280，高 560 / 560 / 560 / 594 / 620 / 600 / 600；dock 与 5 项 TabBar 始终在应用内。390/360/320 下设置两栏折为单列。390×844 下打开 Sheet 的面板盒为 `{x: 8, y: 204.3, width: 374, height: 631.75}`，完整落在视口内；资料库菜单盒 `{x: 108, y: 382, w: 200, h: 123}`，在视口与应用内。
- **背景与玻璃**：页面内 `img[data-glisse-backdrop]` 为 5 个（全部 `data:image/svg+xml`），`canvas[data-glisse-backdrop]` 为 0；`.tempo-app` 在 1440×900 下为 1200×560，dock 在首屏内；切到设置后壁纸 `src` 变化且 `.lg-glass[data-drawn="whole"]` 仍正常重绘。页面作者样式 `backdrop-filter` 在主页只有 `.site-header`，在广播页为 `.site-header` + `.radio-live`（`.material-panel`、`.chip`、`.anatomy-card` 均无）。
- **网络与控制台**：首屏仅 12 个本地相对请求（`index.html`、`vendor/styles.css`、`vendor/app.js`、4 个 Inter woff2、5 个封面 SVG），全部 200，无外部请求；ANGLE SwiftShader 下控制台 0 error / 0 warning，无 pageerror、无请求失败。
- **主题**：浅色/深色 `colorScheme` 首次加载解析正确；页头按钮翻转并写 `atlas-theme:ios=dark`，刷新后仍为 dark；计算值见“主题”一节；设置外观分段控件与账户菜单也可切换并持久化；返回浅色后 `preview-light.png` 基线一致。
- **交互脚本结果（全部通过）**：迷你播放器、工具栏“打开播放面板”、解剖区按钮均可打开 Sheet；关闭按钮 / 遮罩 / Esc 均可关闭；收藏切换为“取消收藏”且 `aria-pressed=true`；Sheet 菜单 3 项且 Esc 只关菜单；播放 2 秒后时间为 `0:02 / -3:32`，下一首切到“凌晨四点的海”；进度滑块 10 次 → 到 `0:10`；随机/循环 `aria-pressed=true`；迷你播放按钮在“暂停/播放”间切换。资料库切专辑/歌曲、按名称排序后首行为“凌晨四点的海”、点击歌曲行同步迷你播放器与右侧栏。搜索“海”显示“1 个结果”，搜索 “zzz” 显示“没有找到”，清除与热门搜索芯片“夜航”正常。广播页 Tempo One 播放按钮工作。设置：飞行模式开启后个人热点 `aria-checked=false` 且 `disabled`，无线局域网/蜂窝网络显示“已关闭”，总结更新为“飞行模式已开启 · 无线局域网与个人热点已关闭”；关闭飞行模式后热点控件恢复可用并保持关闭，可手动重新开启；专注模式可切；亮度 78% → 79%；外观切深色写入 `dark` / `localStorage`，再切回浅色；账户菜单 3 项，切外观生效，“设置”跳转设置视图。解剖区 Switch true→false、SegmentedControl 选中“艺人”、TabBar 选中“资料库”，填充按钮打开 Sheet。
- **图鉴首页**：根 `index.html` 的 `style-data` JSON 解析通过，39 条记录全部具备 `prompt` / `tokens` / `refs`（`refs` 非空数组）；无头 Chromium 渲染 39 张卡片且无控制台错误；`ios` 卡片显示名称 `iOS / Liquid Glass` 与“强绑定 React”徽标；Prompt 同时包含 `Reference stack` 与 `Suggested palette`。Prompt 提到的 4 个链接 `https://github.com/0kzh/glisse`、`https://react.dev/`、`https://lucide.dev/`、`https://fonts.google.com/specimen/Inter` 于 2026-12-28 复测均返回 HTTP 200；卡片 refs 中 HIG 四个页面与 glisse 文档/GitHub 也均返回 200。本次布局与背景改造未修改 Prompt 文本（其表述为 “wallpaper canvas or image”，不绑定手机框），因此独立验证记录仍适用，并在下节注明历史版本差异。

## Prompt 独立验证

- **隔离方式**：把一个全新的子任务（会话 `ses_d47d6d50affegsVmImK6vYhaOX`）放进空目录 `/tmp/opencode/prompt-test-ios`，只给它 `index.html` 里的英文 Prompt 原文，加一句工作目录与交付要求，未提供案例、Token、其他 Prompt 或仓库路径。完成后直接读取 OpenCode 的 `session_part` 记录核对工具调用：共 157 次工具调用，**每一次 shell 调用都显式 `workdir: /tmp/opencode/prompt-test-ios`**，全部 `read` / `write` / `edit` 路径都在该目录内，没有任何 `glob`/`grep`，也没有任何工具输入包含 `/home/nite/dev/ui-style-atlas` 或仓库文件；隔离性来自记录本身而不是子任务自述。
- **产出**：子任务只凭 Prompt 做出了虚构音乐/混音应用 **Drift** 的可交互单页（`glisse 1.0.2` + React 18.3.1 + Lucide + 本地 Inter Variable，单个本地 bundle，`file://` 可开）。它实际使用了 Prompt 列出的全部 11 个 glisse 组件（`Glass`、`Toolbar`、`TabBar`、`Menu`、`Sheet`、`Switch`、`Slider`、`SegmentedControl`、`SearchField`、`ScrollArea`、`Button`），壁纸是带 `data-glisse-backdrop` 的 canvas，内容卡用普通材质，播放面板是带 `snapPoints` 的可拖拽 `Sheet`，并提供浅/深主题切换与 1440×900、390×844 截图；其自测 69/69 通过、六档宽度无横向溢出、运行期无外部请求。
- **与当时案例 `preview.png` 的对照**（验证发生在 2026-12-27 的手机框版本；2026-12-28 案例改为单页应用并改用静态 SVG 壁纸，Prompt 未改）：共同识别点一致——高饱和抽象渐变壁纸之上，悬浮的胶囊工具栏分组、迷你播放器和贴底玻璃 Tab Bar，配普通材质的白色/深灰内容卡；系统蓝承担操作、系统绿只给开关；整体是浅色主视觉 + 深色对应版本，内容从玻璃下方滚过。Drift 当时就是单页仪表盘式编排（没有 iPhone 设备框，也没有音乐/设置双机结构）；字号、间距、圆角与具体文案不同，属于 Prompt 未规定、交给实现者的空间。
- **子任务反馈的 Prompt 摩擦**（记录为此前子任务反馈；当前 Prompt 文本已写为 “mark the wallpaper canvas or image behind glass”，接口与组件清单未变）：① glisse 的 `Toolbar` / `Menu` / 默认 `Sheet` 偏 macOS / iPadOS 语汇，需要页面层布局与 CSS 把它组织成 iOS 26 的悬浮控件；② 标记整屏壁纸为实时 canvas 时，glisse 的透镜取自该 canvas，卡片文字滚到玻璃下方时看到的是壁纸折射而不是卡片本身（案例用 `ScrollArea` 边缘渐隐柔化，并把壁纸改为静态图以省掉每帧重传）；③ Switch / Slider 的折射透镜只在按住或拖动时明显，静止时是磨砂拇指；④ `Sheet` 的 `snapPoints` 按窗口高度计算、存储键与断点等细节 Prompt 未指定，由实现者自行决定。

## Known limits

- SF Pro 不可再分发，Linux 截图以本地 Inter 回退；SF Symbols 换成了 Lucide 图标；页面应用是页面级虚构界面，不是 Apple 设备截图；壁纸与封面均为自绘，不使用 Apple 壁纸或品牌素材。
- 背景使用 5 张带 `data-glisse-backdrop` 的 SVG data URL 静态 `<img>`（`file://` 下同源可被 WebGL 采样），不是 canvas；如果以后要换壁纸实现或改回相对路径资源，必须重新验证 `data-drawn="whole"` 数量，不能仅凭页面能显示判断折射可用。Safari/Firefox 走 glisse 的标记背景路径，极老或禁用 WebGL 的环境退回磨砂玻璃 + 高光描边。
- 为降低实时模糊，`.material-panel`、`.chip`、`.anatomy-card` 不再叠 `backdrop-filter`，材质卡是纯半透明底色 + 高光边；若后续调整壁纸亮度或材质透明度，需重新检查卡片文字与壁纸的对比度。
- 应用的圆角裁切容器 `.tempo-app` 使用 `overflow: hidden`；两个 `Menu` 均设 `align="end"` 并在 `≤390px` 与 1440px 下检查过菜单完全落在应用/视口内。若以后增加菜单项或加宽内容，需要继续确认卡片仍在容器范围内。设置视图与列表的底部留白由 `ScrollArea foot={132}` 提供，新增底部固定控件时需同步检查滚动余量。
- 页面依赖 JavaScript（React + glisse 打包在 `vendor/app.js`）；`<noscript>` 提示可见。`file://` 下 `localStorage` 不可用时主题切换仍工作但不持久化（已用 try/catch 兜住）。
- 性能对比数字来自 headless Chromium 软件渲染（同机相对比较）；真实设备上的 WebGL 性能与帧率需在目标浏览器/GPU 上另测。
- 重新生成 `vendor/app.js` 需要执行 `npm install && node src/build.mjs`；仓库不提交 `node_modules/` 与 `package-lock.json`，与 `cases/liquid-glass` 的做法一致。
