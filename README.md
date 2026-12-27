# UI 风格图鉴

在线预览：<https://ui.nite07.com/>

39 种常见界面风格，每一种配一个**可交互的案例站点**。打开 [index.html](index.html) 可以浏览全部风格并点击卡片直接进入案例；每个案例都按真实参考站的样式语言实现，而不是凭印象手写。

## 目录

- [index.html](index.html)：图鉴首页，缩略图是各案例首屏截图；点卡片打开案例，点卡片右下 `Prompt` 查看设计 Token 与英文 Agent Prompt。首页同样提供浅色 / 深色主题：默认跟随系统，工具栏右侧的按钮可手动切换，选择保存在 `localStorage` 的 `atlas-theme:home`。案例依赖的组件库强绑定某个前端框架时（目前只有 React：antd、mantine、chakra、heroui、radix-themes、cmdk、ios），卡片右上角会标注「强绑定 React」，弹窗里也有说明。

- `cases/<风格 id>/index.html`：该风格的可交互案例站，无构建步骤，`file://` 可直接打开（外部库尽量已放入 `vendor/`，可离线运行）。

- `cases/<风格 id>/notes.md`：实际查看的参考站点 URL、观察到的样式特征、使用的外部库与本地路径、页面结构、验收结果。

- `cases/<风格 id>/preview.png`：1440×900 案例首屏截图；`preview-light.png`、`preview-dark.png` 为两套主题首屏，`preview-390.png` 为 390px 移动端首屏；`refs/` 是实际查看过的参考站点与状态截图。

每个案例都有桌面端与移动端两套布局，并同时提供浅色和深色主题（默认跟随系统，页内可切换）。风格本身只有单一明暗的除外：暗色开发者工具、赛博朋克 HUD、终端/TUI 保持暗色，电子墨水/纸张保持浅色。

> 使用提示：卡片弹窗里的 Agent prompt 说明风格的效果机制与参考库组合，其中提到的每个外部库都附有官方或获取链接；推荐同时把对应 `cases/<id>/index.html` 与 `cases/<id>/notes.md` 交给 Agent 阅读（实际实现与参考站点/库说明），比只贴 prompt 更稳定。


## 速查表

| 分组 | 风格 | English | 案例 | 关键词 | 参考产品 |
|---|---|---|---|---|---|
| 应用与后台 | macOS 分组浅色 | macOS Grouped Light | [打开](cases/macos-light/index.html) · [notes](cases/macos-light/notes.md) | 浅灰画布 #F5F5F7；白色分组卡片；发丝边线 + 微阴影 | Apple HIG、Things 3、Craft |
| 应用与后台 | 暗色开发者工具 | Dark Dev-Tool / Linear-style | [打开](cases/dark-dev/index.html) · [notes](cases/dark-dev/notes.md) | #0A0A0A 近黑画布；#141414 卡片 + 1px 边线；等宽字体显示技术值 | Linear、Vercel、Raycast |
| 应用与后台 | shadcn/ui 中性灰 | shadcn/ui Neutral (Zinc) | [打开](cases/shadcn/index.html) · [notes](cases/shadcn/notes.md) | zinc / neutral 中性灰；1px #E4E4E7 边框；黑白主按钮 | shadcn/ui、Cal.com |
| 应用与后台 | Fluent 2 | Microsoft Fluent 2 | [打开](cases/fluent2/index.html) · [notes](cases/fluent2/notes.md) | Mica / Acrylic 半透明；4–8px 小圆角；Segoe UI Variable | Fluent 2、Windows 11、Microsoft 365 |
| 应用与后台 | Material 3 / Material You | Material 3 / Material You | [打开](cases/material3/index.html) · [notes](cases/material3/notes.md) | 动态取色 tonal surface；16–28px 大圆角；胶囊按钮与 FAB | Material 3、Android、Google Drive |
| 应用与后台 | iOS / Liquid Glass | iOS Liquid Glass · Apple HIG | [打开](cases/ios/index.html) · [notes](cases/ios/notes.md) | 悬浮玻璃工具栏 / Tab Bar；可拖拽 Sheet；透镜开关与滑块；分组材质卡 | Apple HIG、glisse |
| 应用与后台 | IBM Carbon | IBM Carbon Design System | [打开](cases/carbon/index.html) · [notes](cases/carbon/notes.md) | IBM Plex Sans / Mono；8px 栅格；2px 小圆角 | IBM Carbon、IBM Cloud |
| 应用与后台 | Ant Design | Ant Design | [打开](cases/antd/index.html) · [notes](cases/antd/notes.md) | #1677FF 主色；6px 圆角；深色侧边导航 | Ant Design、Ant Design Pro |
| 应用与后台 | 数据密集型仪表盘 | Data-Dense Dashboard | [打开](cases/data-dense/index.html) · [notes](cases/data-dense/notes.md) | 12–13px 小字号；8px 间距体系；KPI + 图表 + 表格 | Grafana、Datadog、Bloomberg Terminal |
| 应用与后台 | AI 原生界面 | AI-Native UI | [打开](cases/ai-native/index.html) · [notes](cases/ai-native/notes.md) | 对话 / 流式内容优先；极简外壳；输入框固定底部 | ChatGPT、Claude、Perplexity、Cursor |
| 应用与后台 | VS Code 工作台 | VS Code Workbench | [打开](cases/vscode/index.html) · [notes](cases/vscode/notes.md) | 标题栏 / 活动栏 / 状态栏 + 文件树；标签页与面包屑；底部问题 / 输出 / 终端；命令面板 | VS Code、vscode.dev |
| 应用与后台 | JetBrains New UI | JetBrains New UI | [打开](cases/jetbrains/index.html) · [notes](cases/jetbrains/notes.md) | 岛屿式圆角工具窗口与编辑器；左右工具窗口条；Inter 13px / JetBrains Mono；通知气泡 | IntelliJ IDEA、JetBrains IDEs |
| 应用与后台 | GNOME libadwaita | GNOME libadwaita | [打开](cases/adwaita/index.html) · [notes](cases/adwaita/notes.md) | headerbar + 侧栏列表；分组卡片与开关；圆角窗口 + 蓝色强调 | GNOME Files、GNOME Text Editor |
| 应用与后台 | 桌面音乐播放器 | Desktop Music Player | [打开](cases/media-player/index.html) · [notes](cases/media-player/notes.md) | #000 画布 + #121212 面板；左侧库导航；底部常驻播放条；绿色强调 | Spotify 桌面播放器 |
| 应用与后台 | Obsidian 笔记界面 | Obsidian-style Notes | [打开](cases/obsidian/index.html) · [notes](cases/obsidian/notes.md) | ribbon 图标栏 + 文件树 + 标签页；编辑 / 预览分栏；双链与 callout；快速切换 | Obsidian |
| 应用与后台 | Mantine 通用工作台 | Mantine App Shell | [打开](cases/mantine/index.html) · [notes](cases/mantine/notes.md) | 顶栏 + 可折叠侧栏 + KPI 卡片 / 表格主区 + 状态栏；8–10px 圆角；发丝边框 + 单一蓝主色 | Mantine、Rivet |
| 应用与后台 | Radix Themes 偏好设置 | Radix Themes Preferences | [打开](cases/radix-themes/index.html) · [notes](cases/radix-themes/notes.md) | 浮动窗口 + 分类侧栏 + 分组设置表单；Switch / Select / SegmentedControl / Slider；底部 Cancel / Save | Radix Themes、Trellis |
| 应用与后台 | Shoelace 主从工具窗 | Shoelace Master–Detail Tool | [打开](cases/shoelace/index.html) · [notes](cases/shoelace/notes.md) | 工具栏 + 可搜索列表 + 详情检查器；可拖分栏与折叠面板；状态栏 | Shoelace、Halyard |
| 应用与后台 | cmdk 命令启动器 | cmdk Command Launcher | [打开](cases/cmdk/index.html) · [notes](cases/cmdk/notes.md) | 无边框圆角浮窗；搜索 + 范围 chips + 分组结果 + 右侧预览；keycap 快捷键条 | cmdk、Keyway |
| 应用与后台 | Chakra UI 记录管理 | Chakra UI Records Shell | [打开](cases/chakra/index.html) · [notes](cases/chakra/notes.md) | 侧栏 + 筛选条 + 数据表格 / 分页；滑出编辑抽屉与表单；单一 teal 强调 | Chakra UI、Tallymark |
| 应用与后台 | HeroUI v3 活动策划台 | HeroUI v3 Event Ops | [打开](cases/heroui/index.html) · [notes](cases/heroui/notes.md) | 浅灰画布 + 白卡片 + 单一亮蓝；胶囊按钮与 24px 圆角；HeroUI v3 真实组件 | HeroUI、Lanyard |
| 应用与后台 | Adobe Spectrum 创意页面搭建器 | Adobe Spectrum Creative Page Builder | [打开](cases/spectrum/index.html) · [notes](cases/spectrum/notes.md) | 分层中性面 + 发丝边框；胶囊强调按钮；左图层 / 中画布 / 右检查器；真实取色器与色板 | Adobe Spectrum、Adobe Express |
| 营销与品牌 | 瑞士极简 / 国际主义 | Swiss Minimalism | [打开](cases/swiss/index.html) · [notes](cases/swiss/notes.md) | 模块化网格；Helvetica / Inter；黑白 + 单红点色 | Braun、Muji、Apple |
| 营销与品牌 | Bento 便当格 | Bento Grid | [打开](cases/bento/index.html) · [notes](cases/bento/notes.md) | 非对称分格；16–24px 圆角；混合尺寸卡片 | Apple iPhone、Linear |
| 营销与品牌 | Aurora / 极光网格渐变 | Aurora UI | [打开](cases/aurora/index.html) · [notes](cases/aurora/notes.md) | 深色底 + 多色模糊光团；蓝紫粉青 mesh；玻璃卡片 | Stripe、Linear、Arc |
| 营销与品牌 | Glassmorphism 玻璃拟态 | Glassmorphism | [打开](cases/glass/index.html) · [notes](cases/glass/notes.md) | backdrop-filter blur；rgba 白色半透明；1px 高光描边 | macOS Control Center、visionOS |
| 营销与品牌 | 新粗野主义 | Neubrutalism | [打开](cases/neubrutalism/index.html) · [notes](cases/neubrutalism/notes.md) | 3–4px 黑色粗描边；硬阴影 4–6px 无模糊；高饱和黄 / 粉 / 蓝 | Gumroad、Figma |
| 营销与品牌 | 杂志编辑网格 | Editorial / Magazine Grid | [打开](cases/editorial/index.html) · [notes](cases/editorial/notes.md) | 大号衬线标题；多栏正文 + 首字下沉；细分隔线与小型大写 | The New York Times、The Verge、Medium |
| 风格化实验 | 新拟态 | Neumorphism | [打开](cases/neumorphism/index.html) · [notes](cases/neumorphism/notes.md) | 同色系凸起 / 凹陷；双向柔和阴影；12–24px 大圆角 | neumorphism.io |
| 风格化实验 | 黏土拟态 | Claymorphism | [打开](cases/claymorphism/index.html) · [notes](cases/claymorphism/notes.md) | 粉彩渐变配色；24px+ 超大圆角；内高光 + 彩色外阴影 | Duolingo |
| 风格化实验 | 赛博朋克 HUD | Cyberpunk / HUD FUI | [打开](cases/cyberpunk/index.html) · [notes](cases/cyberpunk/notes.md) | 近黑底 #04060C；霓虹青 #00E5FF / 洋红；等宽字体与 HUD 标记 | Cyberpunk 2077 |
| 风格化实验 | Y2K 千禧复古 | Y2K / Retro-Futurism | [打开](cases/y2k/index.html) · [notes](cases/y2k/notes.md) | 铬金属渐变文字；虹彩粉蓝紫渐变；气泡 / 圆球 / 星星装饰 | Y2K aesthetic |
| 风格化实验 | 电子墨水 / 纸张 | E-Ink / Paper | [打开](cases/eink/index.html) · [notes](cases/eink/notes.md) | 暖纸底 #F6F1E4；墨黑文字与双线分隔；衬线正文 / 首字下沉 | Readwise Reader、Bear、Kindle |
| 风格化实验 | 自然有机 | Organic / Biophilic | [打开](cases/organic/index.html) · [notes](cases/organic/notes.md) | 大地 / 植物色系；不规则有机圆角；叶片 / 波浪 / 石块形状 | Headspace、Calm、Patagonia |
| 风格化实验 | 终端 / TUI | Terminal CLI / TUI | [打开](cases/terminal/index.html) · [notes](cases/terminal/notes.md) | 全等宽字体；#050806 黑底 + 荧光绿；ASCII 分隔与进度条 | Warp、k9s、btop |
| 历史与特殊 | 扁平设计 2.0 | Flat Design 2.0 | [打开](cases/flat2/index.html) · [notes](cases/flat2/notes.md) | 纯色块、无渐变；无阴影；2–4px 小圆角 | Spotify、Google Workspace |
| 历史与特殊 | 拟物化 | Skeuomorphism | [打开](cases/skeuo/index.html) · [notes](cases/skeuo/notes.md) | 真实材质纹理；多层高光 / 投影；光泽按钮与旋钮 | Apple Books、Teenage Engineering |
| 历史与特殊 | 空间界面 / visionOS | Spatial UI (visionOS) | [打开](cases/spatial/index.html) · [notes](cases/spatial/notes.md) | 悬浮玻璃面板；景深与视差；backdrop blur + 高光 | visionOS、Apple Vision Pro |
| 历史与特殊 | 像素风 / 8-bit | Pixel Art / 8-bit | [打开](cases/pixel/index.html) · [notes](cases/pixel/notes.md) | 有限调色板；硬边无抗锯齿；像素字体 | Press Start 2P |

## 实际参考与外部库（详见各 case 的 notes.md）

| 风格 | 案例产品 | 实际参考站点 | 主要外部库 |
|---|---|---|---|
| macOS 分组浅色 | Kestrel | Things 3、Apple HIG | Tailwind、Lucide、Inter |
| 暗色开发者工具 | Relay | Linear、Raycast | Tailwind、Lucide、Chart.js |
| shadcn/ui 中性灰 | Kestrel AI Gateway | ui.shadcn.com、Cal.com | Tailwind、Lucide、Geist；Prompt 另列社区移植 shadcn/vue、shadcn-svelte、shadcn-solid、spartan |
| Fluent 2 | Lumen Settings | fluent2.microsoft.design、Microsoft Learn | Fluent UI Web Components、Phosphor |
| Material 3 / Material You | Morrow | m3.material.io | Material Web、Material Symbols |
| iOS / Liquid Glass | Tempo | Apple HIG · Materials / Tab bars / Toolbars / Sheets、glisse 文档 | glisse、React、Lucide、Inter |
| IBM Carbon | Vela Cloud | carbondesignsystem.com、cloud.ibm.com | Carbon Styles、Carbon Web Components |
| Ant Design | 云枢工作台 | ant.design、pro.ant.design | Ant Design、React、@ant-design/icons |
| 数据密集型仪表盘 | Sentriq | Grafana Play、Prometheus Demo | Chart.js、Tabulator、Tailwind、Lucide |
| AI 原生界面 | Aster | ChatGPT / DeepSeek / AI Elements / AI SDK demo | Tailwind、Lucide、Typed.js |
| VS Code 工作台 | Cinder Workbench | vscode.dev、VS Code 文档、VS Code UX Guidelines | CodeMirror 5、Codicons |
| JetBrains New UI | Sable | JetBrains IDEA New UI 帮助、IntelliJ 开源主题与 UI 指南 | Tailwind、Lucide、Inter、JetBrains Mono、ExpUI 图标 |
| GNOME libadwaita | Ginkgo | apps.gnome.org、libadwaita 文档、GNOME HIG | ADWaveCSS、Adwaita 图标、Inter |
| 桌面音乐播放器 | Overtone | Spotify 下载页、open.spotify.com、Spotify 支持页 | Tailwind、Lucide、Inter |
| Obsidian 笔记界面 | Tessera | obsidian.md、help.obsidian.md | CodeMirror 5、marked、Lucide、Inter、JetBrains Mono |
| Mantine 通用工作台 | Rivet 工作台 | mantine.dev、Mantine AppShell / Table / Modal 文档 | Mantine、React、Lucide、Inter |
| Radix Themes 偏好设置 | Trellis | radix-ui.com/themes 文档（getting started、theme、组件页） | Radix Themes、Radix Icons、React、Inter |
| Shoelace 主从工具窗 | Halyard 资产台 | shoelace.style 官网与组件文档（button / input / drawer / tab-group / tree / themes） | Shoelace 2.20.1（原生 Web Components，无框架）、系统字体 |
| cmdk 命令启动器 | Keyway | cmdk 官方 demo（Wayback 快照）、pacocoursey/cmdk README | cmdk、React、Lucide、Inter |
| Chakra UI 记录管理 | Tallymark 记录台 | chakra-ui.com 文档（Home、Table、Drawer、Field） | Chakra UI v3、Emotion、React、Lucide、Inter |
| HeroUI v3 活动策划台 | Lanyard | heroui.com 首页与组件文档（Quick Start、Theming、Button、Card、Table、Modal、Drawer、Tabs、Input、Switch、Chip） | HeroUI v3、React Aria Components、Tailwind CSS、React、Lucide、Inter |
| Adobe Spectrum 创意页面搭建器 | Kiln 品牌页工坊 | opensource.adobe.com/spectrum-web-components、spectrum.adobe.com（Colors / Grays / Button / Color area） | Spectrum Web Components 1.12.6、Source Sans 3、Source Serif 4 |
| 瑞士极简 / 国际主义 | Büro Raster | Poster House · The Swiss Grid、Kunsthaus Zürich | Tailwind、Phosphor、Inter Tight |
| Bento 便当格 | Cove | Linear、Apple iPhone | Tailwind、Lucide、Chart.js |
| Aurora / 极光网格渐变 | Lumen | Linear、Stripe | Tailwind、GSAP、Lucide |
| Glassmorphism 玻璃拟态 | Prism | Hype4 Glassmorphism Generator、Tomorrow.io、Clerk | Tailwind、vanilla-tilt.js、Lucide |
| 新粗野主义 | LOUDMOUTH | neobrutalism.com、Gumroad | Tailwind、Phosphor、Archivo Black |
| 杂志编辑网格 | The Long Margin | Aeon、The Verge | Tailwind、Lucide、Fontsource |
| 新拟态 | Halo | neumorphism.io、Creative Tim Soft UI Dashboard | softui-css、Phosphor、Inter |
| 黏土拟态 | Pippin | clay.css demo、Joon、Duolingo | claymorphism-css、GSAP、Phosphor |
| 赛博朋克 HUD | NOCTIS-7 | cyberpunk.net、augmented-ui | augmented-ui、GSAP、Phosphor、Orbitron |
| Y2K 千禧复古 | NOVA STARR | Y2K Revival demo、Brat Generator | Tailwind、GSAP、vanilla-tilt、Lucide |
| 电子墨水 / 纸张 | The Quiet Folio | Tufte CSS、LaTeX.css | Tufte CSS、EB Garamond、Literata、Phosphor |
| 自然有机 | Loam | Headspace、Bamford | Tailwind、GSAP、Phosphor、Fraunces、Inter |
| 终端 / TUI | binnacle | btop、k9s、Warp | xterm.js、FitAddon、JetBrains Mono |
| 扁平设计 2.0 | Lattice | Google Workspace、Trello | Bootstrap 5、Bootstrap Icons、Inter |
| 拟物化 | Aurelia Hi-Fi | 98.css demo、7.css demo、Teenage Engineering | 98.css、Phosphor、Bebas Neue |
| 空间界面 / visionOS | Aurora — Spatial Workspace | Apple visionOS、Spatial UI demo | Three.js、GSAP、Lucide、Tailwind |
| 像素风 / 8-bit | PIXEL QUEST | NES.css demo | NES.css、Press Start 2P、Fusion Pixel |
