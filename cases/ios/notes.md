# iOS Liquid Glass — case notes

Case directory: `ui-style-atlas/cases/ios/`. Fictional product: **Tempo 音乐**（音乐 App）与一组 iOS 设置页原型。页面不包含 Apple 的素材、Logo、SF Symbols 或文案；封面是自绘 SVG，壁纸由页面脚本在 canvas 上实时绘制。

上一版此案例用 Framework7 8.3.4 复刻旧版 Apple HIG（分组 inset 列表、白色圆角卡、`#007AFF` 蓝色链接）。iOS 26 起 Apple 的 HIG 视觉语言改为 Liquid Glass，因此本案例改为用 **glisse 1.0.2**（Apple Liquid Glass 的 React 组件实现）重建，展示悬浮玻璃导航/控件层与普通材质内容层的分层；旧的 `vendor/framework7/` 与 `vendor/framework7-icons/` 已移除。

## 参考核对（2026-12-27）

| 来源 | 查看方式 | 实际观察与复用 |
| --- | --- | --- |
| Apple HIG · Materials — https://developer.apple.com/design/human-interface-guidelines/materials | 页面截图 `refs/ref-apple-hig-materials.png`；同时读取 Markdown 版（`https://developer.apple.com/design/human-interface-guidelines/materials.md`） | Liquid Glass 是“controls and navigation elements”的独立功能层，浮在内容层之上；分 `regular`（随背景明暗变深/变浅）与 `clear`（用于照片/视频等视觉丰富背景，必要时加 35% 暗化层）两种变体；**不要把 Liquid Glass 用在内容层**，内容层用 standard materials（blur / vibrancy 等）；Liquid Glass 效果要克制。驱动本案例：玻璃只给工具栏、Tab Bar、迷你播放器、Sheet 内控件、开关/滑块/分段控件/搜索框与玻璃按钮；歌曲列表、专辑网格、设置分组卡使用半透明普通材质 + 发丝分隔线，不用 `Glass`。 |
| Apple HIG · Tab bars — https://developer.apple.com/design/human-interface-guidelines/tab-bars | 页面截图 `refs/ref-apple-hig-tab-bars.png`；读取 Markdown 版 | Tab bar 漂浮在内容底部，选中项有独立的透镜/不透明外观，未选中项更透明；音乐 App 的 MiniPlayer 可以作为附件排在 Tab Bar 上方；Tab 标签保持单词、简短。驱动本案例：4 个 Tab（主页 / 资料库 / 搜索 / 广播）的贴底玻璃 `TabBar`，上方另起一行玻璃迷你播放器 + 圆形播放按钮。 |
| Apple HIG · Toolbars — https://developer.apple.com/design/human-interface-guidelines/toolbars | 页面截图 `refs/ref-apple-hig-toolbars.png`；读取 Markdown 版 | 工具栏把操作按功能/频率分组到若干块玻璃上；iPhone 顶部常用圆形图标按钮；分组尽量少（一般不超过 3 组）；圆角与工具栏同心；不要过度使用背景和染色。驱动本案例：`Toolbar` 里左右各一个圆形玻璃 `Menu` 触发器（资料库选项、账户），不额外堆叠分组；工具条按钮保持 40px 圆角控件尺寸。 |
| Apple HIG · Sheets — https://developer.apple.com/design/human-interface-guidelines/sheets | 页面截图 `refs/ref-apple-hig-sheets.png`；读取 Markdown 版 | Sheet 从底边滑出，用于与当前上下文密切相关的限定任务；可拖拽/点遮罩关闭，四角圆润。驱动本案例：Now Playing 用 glisse `Sheet`（默认 580px 浮层宽、36px 圆角、可拖拽，支持 Esc / 遮罩 / 页内关闭按钮），桌面两栏、手机 374px 宽单列。 |
| glisse 文档首页 — https://glisse.kelvinzhang.ca/ | 无头 Chromium 截图 `refs/ref-glisse-docs-home.png` | 页面标题显示 Glisse 1.0.2；首屏演示就是带折射的玻璃 Tab Bar / 控件浮在彩色壁纸上；侧栏列出全部组件与 Theming。作为组件 API 与视觉基准，并确认 1.0.2 文档站可直接访问。 |
| glisse · Tab Bar — https://glisse.kelvinzhang.ca/docs/components/tab-bar | 截图 `refs/ref-glisse-tab-bar.png` | “A row of tabs on glass whose selection lifts into a lens while held.” 预览是一排 3 个 Tab 的玻璃条，选中项带透镜抬起，浮在橙红壁纸上。复用真实 `TabBar` 与选中透镜动效。 |
| glisse · Toolbar — https://glisse.kelvinzhang.ca/docs/components/toolbar | 截图 `refs/ref-glisse-toolbar.png` | 工具栏由若干“成组的按钮胶囊 + 插槽”组成，玻璃组高度 36px；图标按钮无边框。复用 `Toolbar` 插槽放置 `Menu` 触发器（菜单触发器为 40px 玻璃圆按钮）。 |
| glisse · Sheet — https://glisse.kelvinzhang.ca/docs/components/sheet | 截图 `refs/ref-glisse-sheet.png` | Sheet 是玻璃面板，可从底边拖起、按 snap points 停留或下拉关闭；面板顶部有 grabber；关闭按钮和标题栏为可选项。复用 `Sheet` 的 open/onOpenChange 与 grabber，页内自绘中文关闭按钮。 |
| glisse · Switch / Slider / Segmented Control — https://glisse.kelvinzhang.ca/docs/components/switch · /slider · /segmented-control | 截图 `refs/ref-glisse-switch.png`、`refs/ref-glisse-slider.png`、`refs/ref-glisse-segmented-control.png` | Switch 拇指按下时抬成清玻璃透镜并沿轨道折射；Slider 拇指拖动时放大下方轨道；Segmented Control 选中项在透镜下移动。复用真实 `Switch`、`Slider`、`SegmentedControl` 搭建设置页与“四个关键细节”演示。 |
| glisse · GitHub — https://github.com/0kzh/glisse | 读取 README 与仓库源码（克隆到本机临时目录检查 `package.json`、`src/`、`site/`、`skills/`）；npm registry 元数据 | MIT 协议；`package.json` 版本 1.0.2；npm 上最新 1.0.2 发布于 2026-12-01（此前 0.1.0–1.0.1 迭代至 1.0.0 于 2026-11-29，仓库近期仍有提交、2.7k stars）；peer 依赖仅 `react` / `react-dom >= 18`，dist 约 356KB JS + 112KB CSS；支持 `data-theme` 强制明暗、`data-glisse-backdrop` 标记背景折射、`--lg-*` 主题变量，并内置 reduced-transparency / contrast / motion 处理。驱动采用：锁定 `glisse@1.0.2`。 |
| Apple · iOS — https://www.apple.com/ios/ | 截图 `refs/ref-apple-ios.png` | 2026-12 页面展示的是 iOS 27 与 Siri AI 的深色营销画面，页面要点中仍列有 “Design & Liquid Glass”；它只用来确认 Liquid Glass 仍是当前 iOS 的设计语言（因此页面 H1 不把版本号写死为 26，卡片描述写“iOS 26 起”），不用作 UI 样式基准。 |

### 观察到的风格特征 → 案例实现

- **玻璃只属于导航与控制层**：初始屏幕有 17 个可见的 glisse 玻璃控件（音乐页工具栏两个 `Menu` 触发器、`SegmentedControl`、迷你播放器 `Glass`、圆形 `Button`、`TabBar`；设置页 3 个 `Switch`、外观 `SegmentedControl`、亮度 `Slider`；四个解剖演示区的 `TabBar` / `Switch` + `Slider` / `SegmentedControl` / 填充 `Button`），外加打开后的 `Sheet` 与其中按钮。内容层（歌曲行、专辑格、电台卡、设置分组卡、账户卡）全部是自写 `.material-panel`：主题化的半透明底色 + `backdrop-filter: blur(22px) saturate(150%)`、0.5px 高光边、26px 圆角、柔和投影；行分隔线从文字左缘缩进，与 HIG standard material 的克制层级一致。
- **折射 / 透镜 / 高光描边**：由 glisse 自己计算（SVG/WebGL 实时背景透镜、边缘提亮、按压拉伸和弹簧回弹），页面不手写 `backdrop-filter` 模拟玻璃控件。两套 375×812 手机壁纸与四个解剖演示背景都在运行时用 canvas 2D 画出渐变与光带，全部带 `data-glisse-backdrop=""`，让玻璃在 Chromium / Safari / Firefox 都按标记背景折射。`--lg-fill`、`--lg-on` 映射到页面主题 token（浅色 `#007AFF` / `#34C759`，深色 `#0A84FF` / `#30D158`），其余 `--lg-*` 使用库默认值；`html[data-theme]` 直接驱动 glisse 的明暗 token。库自带的减弱透明度、增强对比和减弱动效处理未额外覆写；案例自己的均衡器动画与直播红点动画在 `prefers-reduced-motion` 下被关闭。
- **胶囊与同心圆角**：没有覆写 glisse 控件高度（28 / 32 / 40px 体系、默认按钮 40px、Tab Bar 32px 标签高 + 4px 内边距、Sheet 默认 36px 圆角），手机内只通过外层 `transform: scale()` 缩放整机；内容卡 26px、专辑封面 22px、迷你播放器/播放按钮/菜单触发器均为胶囊或圆形；设置图标块为 30px 圆角方块。
- **字体与强调色**：字体栈 `-apple-system, SF Pro Text/Display, Inter, PingFang SC, …`；Linux 截图走本地 Inter 400–700。`#007AFF` / `#0A84FF` 只用于操作、链接、选中项与滑块填充；`#34C759` / `#30D158` 只用于 Switch 开启态；彩色仅出现在封面、壁纸、设置图标块与播放按钮上。
- **内容层控件仍用真组件**：`SearchField`、`Slider`、`Switch`、`SegmentedControl`、`Menu`、`Button`、`Sheet` 都直接来自 glisse；自写的只有内容行/卡片、手机外壳、文字排版、封面/壁纸绘制与页面外壳。

## 主题（浅色 + 深色）

- **主题契约**：`<html lang="zh-CN" data-theme="light">` 是唯一真源；`<head>` 内联脚本先读 `localStorage["atlas-theme:ios"]`，否则读 `matchMedia('(prefers-color-scheme: dark)')`，首帧前写入 `data-theme`。页头右侧有一个带 `data-theme-toggle` 的圆形按钮（中文 `aria-label` 为“切换到深色/浅色模式”，`aria-pressed` 反映当前状态），点击切换 `data-theme`、写回 `localStorage` 并更新 `meta[name="theme-color"]`。设置页的“外观”分段控件也调用同一 `setTheme`，切换同一个 `html[data-theme]` 与存储键，不产生第二套状态。
- **单一 token 集**：`vendor/styles.css` 在 `:root` 定义浅色角色，在 `html[data-theme="dark"]` 重新声明同一组变量；组件规则只使用 `var(--…)`。角色包括页面/文字（`--bg`、`--surface`、`--surface-glass`、`--text*`、`--muted`、`--accent`、`--green`、`--red`、`--sep`、`--hairline`、`--chrome-bg`、`--page-glow-*`）、手机屏幕（`--phone-ink`、`--phone-muted`、`--phone-veil`、`--phone-material`、`--phone-material-edge`、`--phone-card-shadow`、`--phone-row-sep`、`--row-press`、`--home-indicator`、`--frame-bg`、`--frame-edge`）以及 glisse 的 `--lg-fill` / `--lg-on`（引用 `--accent` / `--green`）。封面、壁纸、应用图标块和页面级 token 色块在两套主题下保持相同；页面背景光晕、卡片、文字、屏幕遮罩和玻璃 tint 翻转。
- **浅色（主主题）**：页面底 `#F2F2F7` 加很轻的蓝/粉径向光晕，玻璃芯片与卡片使用半透明白；手机屏幕壁纸叠浅色 veil（顶部 46%、中部 22–26%、底部 46%），深色墨字；系统蓝 `#007AFF`、系统绿 `#34C759`；材质卡为 53% 白的半透明层。
- **深色**：页面底 `#000000` 加蓝/紫径向光晕；表面 `#1C1C1E` / `#2C2C2E`；玻璃芯片/卡片深色半透明；手机壁纸同一幅画叠深色 veil（约 44–56%），文字与状态栏图标翻白；系统蓝 `#0A84FF`、系统绿 `#30D158`；材质卡为 `rgba(24,24,32,.58)`；Sheet 与菜单由 glisse 的 `[data-theme="dark"]` token 自动变深。两张壁纸与四个解剖渐变画布在两种主题下都保留相同的构图与高光色带，只靠页面 token 翻转前景。
- **两套主题的参考依据**：浅色与深色都对照了 Apple HIG Materials 中 regular 玻璃“在深色背景上显得更深、在浅色背景上显得更亮”的描述，以及 glisse 文档中 `data-theme="light|dark"` 与主题变量的说明；glisse 文档站截图是浅色界面（页面右上提供明暗切换圆点），因此深色状态用实际截图 `preview-dark.png`、`refs/state-now-playing-dark.png` 与计算值验证：`body` 背景 `rgb(242,242,247)` → `rgb(0,0,0)`，`--accent` / `--lg-fill` `#007aff` → `#0a84ff`，`--lg-on` `#34c759` → `#30d158`；切换后写入 `atlas-theme:ios` 且刷新后保持。

## 库与资源（全部在本地 vendor/，离线可用）

| 资源 | 版本 / 协议 | 本地位置与说明 |
| --- | --- | --- |
| glisse | 1.0.2 · MIT | 通过 npm 安装 `glisse@1.0.2`，由 esbuild 打进 `vendor/app.js`（约 473KB IIFE，含 React 运行时与样式注入）。`import { ... } from "glisse"` 会一次性把库自带 CSS 注入 `<head>` 最前面；页面样式在 `vendor/styles.css` 中覆盖。许可：`vendor/licenses/glisse-LICENSE.txt`。 |
| React / React DOM / scheduler | 19.3.1 / 19.3.1 / 0.28.0 · MIT | glisse 的 peer 依赖；打进 `vendor/app.js`。许可：`vendor/licenses/react-LICENSE.txt`、`react-dom-LICENSE.txt`、`scheduler-LICENSE.txt`。 |
| lucide-react | 1.96.0 · ISC | 所有图标（状态栏、播放控制、Tab 图标、设置图标块、页面小图标）均来自 Lucide React，未手写 UI 图标；打进 `vendor/app.js`。许可：`vendor/licenses/lucide-react-LICENSE.txt`。 |
| esbuild | 0.28.2 · MIT | 仅开发期构建工具（`src/build.mjs`），不随页面发布。 |
| Inter | 5.2.5 · OFL 1.1 | `vendor/inter/inter-latin-{400,500,600,700}-normal.woff2`（沿用上一版案例文件，原下载自 jsDelivr `@fontsource/inter@5.2.5`）；许可：`vendor/inter/OFL.txt`。 |
| 自绘素材 | — | `assets/cover-night-flight.svg`、`cover-dawn-sea.svg`、`cover-glass-garden.svg`、`cover-city-bloom.svg`、`cover-slow-train.svg`（虚构专辑封面）；手机壁纸与解剖演示背景由 `src/App.jsx` 的 `paintBackdrop()` 在 canvas 上按调色板绘制；favicon 为 `index.html` 里的 data-URI SVG。 |

构建方式（查看不需要构建）：`cd cases/ios && npm install && node src/build.mjs`，会重新生成 `vendor/app.js`。运行期只请求 12 个本地相对路径文件：`index.html`、`vendor/styles.css`、`vendor/app.js`、4 个 Inter woff2、5 个封面 SVG，全部 `file://` 可读、无外部网络请求。页面需要 JavaScript 渲染（React 通过 `vendor/app.js` 挂载到 `#root`）。

选择 glisse 的原因：iOS 26 的 HIG 已进入 Liquid Glass 阶段，旧版 Framework7 主题提供的是 iOS 13–18 的分组列表外观；glisse 是活跃维护、MIT 许可、只有 React 两个 peer 依赖的专用 Liquid Glass 组件库，内置真实折射/透镜与完整控件，符合仓库“优先用成熟外部库、不要手写已有能力”的规则。React 绑定因此写入 `index.html` 的 `fw: "React"`，卡片显示“强绑定 React”，README 的 React 绑定列表也已同步。

## 页面结构

1. **页头**：粘性半透明站点头（blur + 发丝线）：Tempo 品牌标、`UI 风格图鉴 · iOS / Liquid Glass`、锚点“风格解剖 / 组件清单”、圆形 `[data-theme-toggle]`、蓝色胶囊“开始体验”。
2. **Hero**：左侧 eyebrow（Case 06 · 应用与后台）、H1 `iOS / Liquid Glass`、中文导语（Apple HIG 的 Liquid Glass 分层 + glisse）、4 条特性行（Lucide 图标 + 彩色圆角图标块：悬浮玻璃工具栏与 Tab Bar / 可拖拽 Sheet 与透镜控件 / 分组设置与标准材质 / 折射高光与自适应明暗）、Token 芯片（`#007AFF`、`#34C759`、胶囊 + 36px Sheet 圆角、rgba 玻璃高光、SF Pro → Inter）、操作按钮（查看风格解剖、glisse 文档、Apple HIG · Materials）。右侧是两台 375×812 的 CSS 手机框（10px 黑色边框、Dynamic Island、状态栏、Home Indicator，按 `--phone-scale` 缩放：1440 桌面 .84，≤1180 .77，≤980 .82，≤520 纵向堆叠 .92，≤380 .74）：
   - **Tempo 音乐**：canvas 壁纸（`data-glisse-backdrop`）+ 主题 veil；顶部 `Toolbar` 左右两个圆形玻璃 `Menu`（资料库选项 / 账户），`ScrollArea`（`bar=100`、`foot=148`）滚动内容从下方穿过玻璃并渐隐；四个 Tab 视图——主页（问候、最近播放横向封面轨、为你推荐 2×2 混音卡）、资料库（34px 大标题 + 玻璃 `SegmentedControl` 歌曲/专辑/艺人切换；歌曲为普通材质行列表，当前曲目显示强调色标题与均衡器；专辑 2 列网格；艺人圆形头像行）、搜索（玻璃 `SearchField`、热门搜索玻璃小按钮、曲风卡片、结果列表、无结果空态与清除按钮）、广播（封面大卡 + 玻璃播放圆钮、其余电台行）；底部悬浮玻璃迷你播放器（`Glass interactive` 胶囊，可点击或键盘 Enter/Space 打开 Sheet）+ 独立圆形 `Button` 播放/暂停 + 4 项玻璃 `TabBar`。
   - **设置**：同款壁纸 + veil，`ScrollArea`（`bar=54`、`foot=26`）；大标题“设置”；普通材质账户卡；四组设置卡——“网络与连接”（飞行模式 `Switch`、无线局域网/蜂窝网络值、个人热点 `Switch`）、“通知与专注”（通知、声音与触感、专注模式 `Switch`、屏幕使用时间）、“显示与亮度”（外观 `SegmentedControl` 联动站点主题、亮度 `Slider` 带百分比）、“通用”（关于本机、软件更新、存储空间）；组尾说明与彩色 30px 图标块。
3. **Now Playing Sheet**（页面级 glisse `Sheet`，`<dialog>` 顶层）：grabber、可拖拽、Esc/遮罩/右上关闭按钮关闭；内容顶部“正在播放”+ 收藏 `Button`（心形变红并 `aria-pressed`）+ `Menu`（添加到播放列表 / 分享歌曲 / 查看专辑）+ 关闭 `Button`；封面、标题/艺人·专辑、进度 `Slider` 与已播/剩余时间、随机/上一首/填充蓝播放暂停/下一首/循环按钮（激活时 `tint` 变强调蓝并 `aria-pressed`）、音量 `Slider`、输出设备行。≥720px 视口为 200px 封面 + 右侧详情两栏，窄屏改为堆叠（240px 封面居中）。
4. **“四个关键细节”**：四张卡片各自带一块 150px 高的自绘渐变舞台（canvas，`data-glisse-backdrop`）与一个真实、可交互的 glisse 控件——`TabBar`（3 个 Tab）、`Switch` + `Slider`、`SegmentedControl`（歌曲/专辑/艺人）、填充 `Button`“打开正在播放”（点击打开 Sheet）；下方文案对应 HIG 的悬浮栏、透镜控件、同心圆角与 Sheet 分层；底部“实现栈”芯片列出 glisse 1.0.2 · MIT、React 19.3.1、Lucide Icons、Inter（SF Pro 回退）与本地 vendor 离线说明。
5. **页脚**：案例声明 + 推荐把本页 `index.html` 与 `notes.md` 连同 Prompt 一起交给 Agent 的使用提示，以及 HIG Materials / Tab bars / Toolbars / glisse GitHub 参考链接。

响应式：≥1181px 双栏 Hero（文案 + 两台并排手机）；≤1180px 手机缩小、解剖卡 2 列；≤980px Hero 单列、解剖标题纵排；≤720px 隐藏导航链接与品牌副标题、页脚纵排；≤520px 手机纵向堆叠、解剖卡单列；≤380px 手机再缩小。Sheet 在 390px 下为 374px 宽浮层，不超出视口。

## 交互（全部为真实行为）

- **播放**：曲目行/专辑/艺人/主页封面/推荐卡/电台卡点击更新当前曲目并播放；Sheet 与迷你播放器共享状态；播放中每秒推进进度，到曲末自动切下一首（循环开启则从头）；随机开启时下一首随机；上一首在已播放 >3 秒时回到开头，否则切上一首；进度 `Slider` 可拖动/键盘调；音量 `Slider` 可调；收藏按曲目逐一记忆；随机/循环按钮切换 `aria-pressed` 与蓝色 tint。
- **Now Playing Sheet**：迷你播放器胶囊点击或 Enter/Space、解剖区“打开正在播放”按钮均可打开；Esc、点击遮罩、右上关闭按钮均可关闭；打开时焦点进入对话框；Sheet 内 `Menu` 可展开并在选择后留在 Sheet 内。
- **Tab 与资料库**：4 个 Tab 切换视图并复位滚动；资料库 `SegmentedControl` 在歌曲/专辑/艺人视图间切换；`资料库选项` `Menu` 的“按名称排序”/“按最近添加排序”改变歌曲顺序；`账户` `Menu` 的“切换到深色/浅色外观”联动主题。
- **搜索**：`SearchField` 实时按歌名/艺人/专辑/曲风过滤（大小写不敏感）；清除按钮/无结果页“清除搜索”复位；热门搜索芯片与曲风卡片直接填入查询词。
- **设置**：飞行模式开启时关闭并禁用个人热点 `Switch`，无线局域网/蜂窝网络显示“已关闭”，组尾总结同步更新；关闭飞行模式恢复；专注模式 `Switch` 直接切换；外观 `SegmentedControl` 切换站点明暗主题并持久化；亮度 `Slider` 更新百分比；滚动时内容穿过状态栏与底部区域渐隐。
- **主题**：页头 `[data-theme-toggle]` 与账户菜单/设置外观均可切换 `html[data-theme]`，写 `localStorage["atlas-theme:ios"]`，刷新后保持。
- **解剖演示**：`TabBar` 可切换选中项、`Switch`/`Slider` 可操作、`SegmentedControl` 可切换、填充 `Button` 打开 Sheet；在这些演示中玻璃直接压在标记的 canvas 上，折射在支持的浏览器中跨浏览器成立。

## 验收结果（2026-12-27）

环境：Chromium 159.0.8154.58 headless（`playwright-core` 1.66.1，`--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`），`file://` 直接打开。

- **截图**（`file` 校验尺寸）：`preview.png` 与 `preview-light.png` 均为 1440×900、内容相同（md5 一致），浅色首屏；`preview-dark.png` 1440×900 深色；`preview-390.png` 390×844 浅色；`refs/state-now-playing.png`、`refs/state-now-playing-dark.png`、`refs/state-menu.png`、`refs/state-search.png`、`refs/state-settings-airplane.png` 为 1440×900，`refs/state-mobile-sheet.png` 为 390×844。
- **横向溢出**：1440 / 1280 / 1024 / 768 / 390 / 360 / 320 宽度下 `documentElement.scrollWidth === innerWidth`；逐元素扫描（排除 glisse 为透镜滤镜留出的 `.lg-tab-labels` 负边距层）在全部宽度下越界元素数为 0；390×844 下打开 Sheet 的面板盒为 `{x: 8, y: 204.25, width: 374, height: 631.75}`，完整落在视口内。
- **网络与控制台**：首屏仅 12 个本地相对请求（`index.html`、`vendor/styles.css`、`vendor/app.js`、4 个 Inter woff2、5 个封面 SVG），全部 200，无外部请求；ANGLE SwiftShader 下控制台 0 error / 0 warning，无 pageerror、无请求失败。若强制 `--disable-gpu` 的纯软件 GL 路径，Chromium 会额外打印一条 glisse WebGL 透镜的 `GPU stall due to ReadPixels` 驱动性能提示，不是页面代码报错。
- **主题**：浅色/深色 `colorScheme` 首次加载解析正确；页头按钮翻转并写 `atlas-theme:ios=dark`，刷新后仍为 dark；计算值见“主题”一节；设置页外观分段控件与账户菜单也可切换并持久化；返回浅色后 `preview-light.png` 基线一致。
- **交互脚本结果**：迷你播放器打开 Sheet；Esc / 右上关闭按钮 / 点击遮罩均关闭；心形点击后按钮变成“取消收藏”且 `aria-pressed=true`；Sheet 菜单列出 3 项并可选；点击播放后 2 秒时间变成 `0:02 / -3:32` 且按钮变为“暂停”；下一首切到“凌晨四点的海”；进度滑块按 10 次 → 键到 `0:10 / -3:48`；随机/循环 `aria-pressed` 变 true；迷你播放按钮标签在“暂停/播放”间切换；资料库菜单“按名称排序”后首行为“凌晨四点的海”；4 个 Tab 正常切换，搜索“海”得 1 条结果，搜索 “zzz” 显示“没有找到‘zzz’”空态；飞行模式开启后热点 `Switch` 为 false 且 disabled，总结变为“飞行模式已开启 · 无线局域网与个人热点已关闭”；专注模式切换；外观切深色写入 `dark`/localStorage；亮度从 78% 调到 79%；解剖区 Switch 从 true→false、SegmentedControl 选中“艺人”、TabBar 选中“资料库”。
- **图鉴首页**：根 `index.html` 的 `style-data` JSON 解析通过，39 条记录全部具备 `prompt` / `tokens` / `refs`（`refs` 非空数组）；无头 Chromium 渲染 39 张卡片且无控制台错误；`ios` 卡片显示名称 `iOS / Liquid Glass` 与“强绑定 React”徽标；Prompt 同时包含 `Reference stack` 与 `Suggested palette`。Prompt 提到的 4 个链接 `https://github.com/0kzh/glisse`、`https://react.dev/`、`https://lucide.dev/`、`https://fonts.google.com/specimen/Inter` 均返回 HTTP 200；卡片 refs 中 HIG 四个页面与 glisse 文档/GitHub 也均返回 200。
- **Prompt 独立验证**：已通过独立子任务验证，详见下一节。

## Prompt 独立验证

- **隔离方式**：把一个全新的子任务（会话 `ses_d47d6d50affegsVmImK6vYhaOX`）放进空目录 `/tmp/opencode/prompt-test-ios`，只给它 `index.html` 里的英文 Prompt 原文，加一句工作目录与交付要求，未提供案例、Token、其他 Prompt 或仓库路径。完成后直接读取 OpenCode 的 `session_part` 记录核对工具调用：共 157 次工具调用，**每一次 shell 调用都显式 `workdir: /tmp/opencode/prompt-test-ios`**，全部 `read` / `write` / `edit` 路径都在该目录内，没有任何 `glob`/`grep`，也没有任何工具输入包含 `/home/nite/dev/ui-style-atlas` 或仓库文件；隔离性来自记录本身而不是子任务自述。
- **产出**：子任务只凭 Prompt 做出了虚构音乐/混音应用 **Drift** 的可交互单页（`glisse 1.0.2` + React 18.3.1 + Lucide + 本地 Inter Variable，单个本地 bundle，`file://` 可开）。它实际使用了 Prompt 列出的全部 11 个 glisse 组件（`Glass`、`Toolbar`、`TabBar`、`Menu`、`Sheet`、`Switch`、`Slider`、`SegmentedControl`、`SearchField`、`ScrollArea`、`Button`），壁纸是带 `data-glisse-backdrop` 的 canvas，内容卡用普通材质，播放面板是带 `snapPoints` 的可拖拽 `Sheet`，并提供浅/深主题切换与 1440×900、390×844 截图；其自测 69/69 通过、六档宽度无横向溢出、运行期无外部请求。
- **与本案例 `preview.png` 对照**：共同识别点一致——高饱和抽象渐变壁纸之上，悬浮的胶囊工具栏分组、迷你播放器和贴底玻璃 Tab Bar，配普通材质的白色/深灰内容卡；系统蓝承担操作、系统绿只给开关；整体是浅色主视觉 + 深色对应版本，内容从玻璃下方滚过。差异在预期范围内：Drift 是单页仪表盘式编排（没有两台 iPhone 设备框，也没有复刻音乐/设置双机结构），字号、间距、圆角与具体文案都不同，属于 Prompt 未规定、交给实现者的空间。
- **子任务反馈的 Prompt 摩擦**（记录在此，本轮未改 Prompt，因为产出与预期一致）：① glisse 的 `Toolbar` / `Menu` / 默认 `Sheet` 偏 macOS / iPadOS 语汇，需要页面层布局与 CSS 把它组织成 iOS 26 的悬浮控件；② 标记整屏壁纸 canvas 后，glisse 的透镜取自该 canvas，卡片文字滚到玻璃下方时看到的是壁纸折射而不是卡片本身（案例用 `ScrollArea` 边缘渐隐柔化）；③ Switch / Slider 的折射透镜只在按住或拖动时明显，静止时是磨砂拇指；④ `Sheet` 的 `snapPoints` 按窗口高度计算、存储键与断点等细节 Prompt 未指定，由实现者自行决定。

## Known limits

- SF Pro 不可再分发，Linux 截图以本地 Inter 回退；SF Symbols 换成了 Lucide 图标；手机外框是 CSS 绘制的通用设备框，不是 Apple 设备截图；壁纸与封面均为自绘，不使用 Apple 壁纸或品牌素材。
- 手机屏幕内的壁纸 canvas 已标记 `data-glisse-backdrop`，同时内容层的半透明材质卡会叠在壁纸之上；Chromium 下标记背景折射与实时内容滚动均正常（已截图验证滚动穿过顶部与底部栏），Safari/Firefox 走 glisse 的标记背景路径，极老或禁用 WebGL 的环境退回毛玻璃 + 高光描边。
- 顶部两个 `Menu` 放在手机屏幕的 `overflow: hidden` 圆角裁切容器内，因此分别设为 `align="start"`（左侧）与 `align="end"`（右侧），菜单卡 200px 宽完全落在 375px 屏幕内；已在浅色/深色、1440 与 390 断点验证不被裁切、条目可点击。若以后增加菜单项或加宽内容，需要继续确认卡片仍在屏幕范围内。
- 页面依赖 JavaScript（React + glisse 打包在 `vendor/app.js`）；`<noscript>` 提示可见。`file://` 下 `localStorage` 不可用时主题切换仍工作但不持久化（已用 try/catch 兜住）。
- 重新生成 `vendor/app.js` 需要执行 `npm install && node src/build.mjs`；仓库不提交 `node_modules/` 与 `package-lock.json`，与 `cases/liquid-glass` 的做法一致。
