# UI 风格图鉴

在线预览：<https://ui.nite07.com/>

28 种常见界面风格，每一种配一个**可交互的案例站点**。打开 [index.html](index.html) 可以浏览全部风格并点击卡片直接进入案例；每个案例都按真实参考站的样式语言实现，而不是凭印象手写。

## 目录

- [index.html](index.html)：图鉴首页，缩略图是各案例首屏截图；点卡片打开案例，点卡片右下 `Prompt` 查看设计 Token 与英文 Agent Prompt。

- `cases/<风格 id>/index.html`：该风格的可交互案例站，无构建步骤，`file://` 可直接打开（外部库尽量已放入 `vendor/`，可离线运行）。

- `cases/<风格 id>/notes.md`：实际查看的参考站点 URL、观察到的样式特征、使用的外部库与本地路径、页面结构、验收结果。

- `cases/<风格 id>/preview.png`：1440×900 案例首屏截图。


## 速查表

| 分组 | 风格 | English | 案例 | 关键词 | 参考产品 |
|---|---|---|---|---|---|
| 应用与后台 | macOS 分组浅色 | macOS Grouped Light | [打开](cases/macos-light/index.html) · [notes](cases/macos-light/notes.md) | 浅灰画布 #F5F5F7；白色分组卡片；发丝边线 + 微阴影 | Apple HIG、Things 3、Craft |
| 应用与后台 | 暗色开发者工具 | Dark Dev-Tool / Linear-style | [打开](cases/dark-dev/index.html) · [notes](cases/dark-dev/notes.md) | #0A0A0A 近黑画布；#141414 卡片 + 1px 边线；等宽字体显示技术值 | Linear、Vercel、Raycast |
| 应用与后台 | shadcn/ui 中性灰 | shadcn/ui Neutral (Zinc) | [打开](cases/shadcn/index.html) · [notes](cases/shadcn/notes.md) | zinc / neutral 中性灰；1px #E4E4E7 边框；黑白主按钮 | shadcn/ui、Cal.com |
| 应用与后台 | Fluent 2 | Microsoft Fluent 2 | [打开](cases/fluent2/index.html) · [notes](cases/fluent2/notes.md) | Mica / Acrylic 半透明；4–8px 小圆角；Segoe UI Variable | Fluent 2、Windows 11、Microsoft 365 |
| 应用与后台 | Material 3 / Material You | Material 3 / Material You | [打开](cases/material3/index.html) · [notes](cases/material3/notes.md) | 动态取色 tonal surface；16–28px 大圆角；胶囊按钮与 FAB | Material 3、Android、Google Drive |
| 应用与后台 | iOS / Apple HIG | iOS / Apple HIG | [打开](cases/ios/index.html) · [notes](cases/ios/notes.md) | 分组 inset 列表；大标题 + 小号说明；44pt 触控热区 | Apple HIG、iOS、Apple Music |
| 应用与后台 | IBM Carbon | IBM Carbon Design System | [打开](cases/carbon/index.html) · [notes](cases/carbon/notes.md) | IBM Plex Sans / Mono；8px 栅格；2px 小圆角 | IBM Carbon、IBM Cloud |
| 应用与后台 | Ant Design | Ant Design | [打开](cases/antd/index.html) · [notes](cases/antd/notes.md) | #1677FF 主色；6px 圆角；深色侧边导航 | Ant Design、Ant Design Pro |
| 应用与后台 | 数据密集型仪表盘 | Data-Dense Dashboard | [打开](cases/data-dense/index.html) · [notes](cases/data-dense/notes.md) | 12–13px 小字号；8px 间距体系；KPI + 图表 + 表格 | Grafana、Datadog、Bloomberg Terminal |
| 应用与后台 | AI 原生界面 | AI-Native UI | [打开](cases/ai-native/index.html) · [notes](cases/ai-native/notes.md) | 对话 / 流式内容优先；极简外壳；输入框固定底部 | ChatGPT、Claude、Perplexity、Cursor |
| 营销与品牌 | 瑞士极简 / 国际主义 | Swiss Minimalism | [打开](cases/swiss/index.html) · [notes](cases/swiss/notes.md) | 模块化网格；Helvetica / Inter；黑白 + 单红点色 | Braun、Muji、Apple |
| 营销与品牌 | Bento 便当格 | Bento Grid | [打开](cases/bento/index.html) · [notes](cases/bento/notes.md) | 非对称分格；16–24px 圆角；混合尺寸卡片 | Apple iPhone、Linear |
| 营销与品牌 | Aurora / 极光网格渐变 | Aurora UI | [打开](cases/aurora/index.html) · [notes](cases/aurora/notes.md) | 深色底 + 多色模糊光团；蓝紫粉青 mesh；玻璃卡片 | Stripe、Linear、Arc |
| 营销与品牌 | Glassmorphism 玻璃拟态 | Glassmorphism | [打开](cases/glass/index.html) · [notes](cases/glass/notes.md) | backdrop-filter blur；rgba 白色半透明；1px 高光描边 | macOS Control Center、visionOS |
| 营销与品牌 | Liquid Glass 液态玻璃 | Liquid Glass · Apple 2025 | [打开](cases/liquid-glass/index.html) · [notes](cases/liquid-glass/notes.md) | 折射 / 透镜感半透明；高光内阴影；流动形变与弹性 | Apple HIG · Materials、visionOS |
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
| shadcn/ui 中性灰 | Kestrel AI Gateway | ui.shadcn.com、Cal.com | Tailwind、Lucide、Geist |
| Fluent 2 | Lumen Settings | fluent2.microsoft.design、Microsoft Learn | Fluent UI Web Components、Phosphor |
| Material 3 / Material You | Morrow | m3.material.io | Material Web、Material Symbols |
| iOS / Apple HIG | Tempo | Apple HIG、Apple 支持手册 | Framework7、Framework7 Icons |
| IBM Carbon | Vela Cloud | carbondesignsystem.com、cloud.ibm.com | Carbon Styles、Carbon Web Components |
| Ant Design | 云枢工作台 | ant.design、pro.ant.design | Ant Design、React、@ant-design/icons |
| 数据密集型仪表盘 | Sentriq | Grafana Play、Prometheus Demo | Chart.js、Tabulator、Tailwind、Lucide |
| AI 原生界面 | Aster | ChatGPT / DeepSeek / AI Elements / AI SDK demo | Tailwind、Lucide、Typed.js |
| 瑞士极简 / 国际主义 | Büro Raster | Poster House · The Swiss Grid、Kunsthaus Zürich | Tailwind、Phosphor、Inter Tight |
| Bento 便当格 | Cove | Linear、Apple iPhone | Tailwind、Lucide、Chart.js |
| Aurora / 极光网格渐变 | Lumen | Linear、Stripe | Tailwind、GSAP、Lucide |
| Glassmorphism 玻璃拟态 | Prism | Hype4 Glassmorphism Generator、Tomorrow.io、Clerk | Tailwind、vanilla-tilt.js、Lucide |
| Liquid Glass 液态玻璃 | Prism — Spatial Player | Apple HIG Materials、liquid-glass-react demo | liquid-glass-react、React、GSAP、Lucide |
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

## 给 Agent 的用法

1. 先确定 **1 个主风格**（来自「应用与后台」或平台系统），营销页再配 **1 个品牌风格**；两个强风格（如 Cyberpunk + Neumorphism）不要混用。

2. 打开对应案例站看真实交互与布局，再读该案例的 `notes.md` 找到参考站点与外部库。

3. 卡片里的 **Design tokens** 转成 CSS 变量，**Agent prompt** 直接贴进任务；需要更严格时把参考站点的具体规则也写进 brief。

4. 参考产品只提供方向，不要照抄品牌资产、Logo 或受版权保护的插画。每个案例都是虚构产品（名称与文案原创）。

5. 案例页尽量离线自包含；若你的环境不能打开本地文件，可用任意静态文件服务器托管整个目录。


## 两张输入截图分别对应什么

- 浅色仪表盘截图偏 **macOS Grouped Light**：浅灰画布 + 白色圆角分组卡片 + 发丝边线 + 极轻阴影 + 系统字体；也接近 `shadcn/ui` 的 Zinc 中性主题。

- 深色邮箱截图偏 **Dark Dev-Tool**：近黑画布 + 炭黑卡片 + 1px 深灰边线 + 等宽技术值 + 克制的绿色状态点；同时带一点 `现代暗色 macOS` 的分组列表感。
