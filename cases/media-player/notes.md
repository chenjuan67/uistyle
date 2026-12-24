# media-player — 桌面音乐播放器 / Desktop Music Player（深色主主题，both）

虚构产品：**Overtone**，一个 Electron/CEF 桌面音乐播放器。页面是一个可用的应用外壳（左侧库导航 +
主内容浏览 + 底部常驻 now-playing 播放条 + 可开合队列/歌词面板），不是静态样张。全站没有使用任何
Spotify 的品牌名、logo、文案或图片；曲目、歌手、专辑、歌单、歌词均为虚构，封面只用 CSS 渐变 +
伪元素唱片纹理绘制（页面 `<img>` 数为 0）。

## 参考站核对（全部为 2026-12-24 实际查看）

| 来源 | URL | 查看方式与截图 | 实际观察 |
| --- | --- | --- | --- |
| Spotify Web Player（未登录浏览态） | https://open.spotify.com/ | 无头 Chromium 1440×900 实截 `refs/ref-spotify-web-player.png`；并用 CDP 读取计算样式 | 页面**未强制登录**，直接渲染出浏览态应用外壳：画布纯黑 `rgb(0,0,0)`；左侧库面板与主面板均为 `rgb(18,18,18)`、圆角 `8px`，面板间距 `8px`；面板顶部从 `y=64` 开始（顶栏高 64px）；左侧面板宽 `320px`（另一次测量 331px，含面板内边距）；主面板 `x=336` 起；顶栏搜索框 `348×48px`、圆角 `500px`、背景 `rgb(31,31,31)`、placeholder 色 `#B3B3B3`；导航圆形按钮 `48×48`、圆角 `50%`，激活态背景 `rgb(31,31,31)`；内容卡片宽 `196px`、圆角 `6px`、内边距 `12px`；栏目标题 `24px/700`、白色；正文次级色 `rgb(179,179,179)` 即 `#B3B3B3`；登录按钮为白色胶囊，正文/标题用自家字体 `SpotifyMixUI`（专有，不可用）。**未登录态的底部是紫色渐变促销条，不是 now-playing 播放条**，因此播放条结构不能从这张截图观察。 |
| Spotify 官方下载页 | https://www.spotify.com/download/ → 302 → `/us/download/linux` | `curl -L` 200；无头 Chromium 实截 `refs/ref-spotify-download.png` | 深色长文页：顶部蓝色地区提示条 + 黑色站点头，正文底色 `#121212` 附近，内容列居中约 `770px`，H1 约 48px/700 白色，正文灰色，行内代码块白底小圆角，链接蓝紫色。**此页没有桌面客户端界面截图**（是 Linux 安装说明）。 |
| Spotify Windows 下载页 | https://www.spotify.com/us/download/windows/ | `curl` 200；实截 `refs/ref-spotify-windows.png` | 营销页：上半部照片背景 + 白色大标题 + 深色商店按钮，下半部白底黑字（"Listen on mobile and tablet, too"）。同样不是应用界面，只用于对照白底/近黑文字关系。 |
| Spotify 支持页 — Now Playing view | https://support.spotify.com/us/article/now-playing/ | `curl` 200；实截 `refs/ref-spotify-support-nowplaying.png` | 官方支持站深色主题：近黑底 + `#242424` 卡片、8px 圆角、40px 白色 H1、表格分隔线、绿色胶囊 CTA（登录按钮）。正文说明 Now Playing 视图可播放/暂停/切歌、保存曲目、查看队列/专辑等，是队列与播放条功能语义的依据。 |
| 不可达/无效记录 | https://support.spotify.com/us/article/desktop-app/ 与 `/us/article/how-to-use-the-desktop-app/` | `curl` 返回 200 外壳页，但浏览器实截为官方 "This page is out of tune" 404 页 | 文章不存在，未采用，也未保存为 `refs/` 截图。 |
| 不可达记录 | https://newsroom.spotify.com/2023-06-20/spotify-desktop-experience-redesign-your-library-now-playing-views-customize | `curl` 200（162 KB），但无头 Chromium 页面加载失败（`ERR_HTTP_RESPONSE_CODE_FAILURE`，加 `--ignore-certificate-errors` 重试仍失败） | 无法真实截图/查看，仅从搜索摘要得知 2023 桌面改版存在右侧 Now Playing 面板；**不作为视觉依据**。 |

### 观察后复用的风格语言

- **壳层**：纯黑画布 `#000000` + `#121212` 面板 + `#181818`/`#1F1F1F` 抬升层；面板 `8px` 圆角、`8px` 间隙；
  64px 顶栏；300px 左栏（参考实测 320px，为在 1024px 仍留出主区略收窄）；底部 88px 常驻播放条；
  右侧 320px 面板（队列/歌词）。
- **形状**：卡片/行/封面 `6px` 圆角，面板 `8px`；胶囊搜索框、圆形 44px 顶栏按钮与 34px 图标按钮；
  白色圆形播放按钮（深色主题下 `--play-bg:#FFFFFF`、图标黑），浅色主题反转为近黑圆 + 白图标。
- **排版**：正文 14px；栏目标题 22px/700（参考 24px/700）；页面主标题 30px/700；列表行标题 14px/600 +
  12px 次级；歌单页标题 44px/700。参考站字体 `SpotifyMixUI` 专有，替代为 Inter（见库表）。
- **颜色角色**：文字 `#FFFFFF`、次级 `#B3B3B3`、弱化 `#7C7C7C`；绿色只给播放/进度/当前曲目/主操作，
  其余保持中性（深色 `#2FE07F`，浅色降为 `#0B8F53` 保对比度）；进度轨道 `rgba(255,255,255,.22)`；
  行 hover `rgba(255,255,255,.06)`。
- **内容卡片**：方形封面（参考 196px 卡宽，本页用 `auto-fill minmax(168px,1fr)` 自适应 5 列）+ 标题 +
  一行描述截断；quick tile 为 64px 封面贴左的横向条。封面用 CSS 渐变 + 同心圆/高光伪元素模拟唱片，
  不使用任何外部图片。
- **动效**：150–250ms 的 hover 背景/颜色过渡；播放按钮 hover `scale(1.04~1.06)`、按下 `scale(.94~.97)`；
  当前行三根绿色均衡器竖条（仅播放中动画）；进度条 hover 变亮并出现 12px 圆点；歌词当前行放大 1.02 并变白。

### 浅色主题来源说明

Spotify 桌面/网页播放器本身没有浅色应用主题。本案例的浅色主题是**自拟派生**：保留同一套面板/间隙/
发丝边/圆角/排版与绿色强调角色，只把画布换为 `#EDEFF3`、面板换为白色、文字换为 `#111418`、
次级 `#5D6573`、主区顶部环境色换为 `#DCE9E1`，强调色压深到 `#0B8F53`。白底 + 近黑文字的白底
对照只参考了 `https://www.spotify.com/us/download/windows/` 的白底区块（`ref-spotify-windows.png`），
它并非应用浅色主题；`notes` 如实标注：**浅色主题没有官方应用参考，是派生设计**。

## 主题契约（both，主主题深色）

- `<html data-theme="light|dark">` 是唯一真源；CSS 用 `:root` 与 `html[data-theme="dark"]` 两组相同的
  CSS 变量块定义两套配色，组件规则只引用变量（除两组变量定义块和一处说明性注释外，样式表无硬编码 hex；
  封面/画板色板在两组块中都出现；JS 仅在同步 `meta[name="theme-color"]` 时写入两个主题色值）。
- `<head>` 内联脚本首屏前解析：优先 `localStorage["atlas-theme:media-player"]`，否则
  `matchMedia('(prefers-color-scheme: dark)')`。
- 顶栏右侧一个可见按钮 `[data-theme-toggle]`（月亮/太阳图标随主题切换）带动态 `aria-label`：
  `Switch to dark theme` / `Switch to light theme`；点击翻转并写入同 key，刷新后保持。
- `meta[name="theme-color"]` 同步为 `#000000`（dark）/`#EDEFF3`（light）。
- 翻转的角色：canvas、panel、各界面的抬升层、field、main-top 渐变、text/muted/subtle、border、
  accent 及 on-accent、play 按钮前景/背景、进度轨道/填充、hover 填色、阴影、滚动条、focus 环、
  danger；封面画板色（`--cv-*`）与唱片高光在两主题中保持一致。布局与交互机制不变。
- 实测：系统 dark 且无存储 → `data-theme="dark"`；系统 light → `light`；点击 toggle → 写入
  `atlas-theme:media-player`，reload 后仍保持；深色 `body` 背景 `rgb(0,0,0)`、浅色 `rgb(237,239,243)`。

## Vendored 库（无构建步骤，离线 `file://` 直接运行）

| 库 | 版本 / 来源 | 本地路径 | 许可 |
| --- | --- | --- | --- |
| Tailwind CSS Play CDN | 浏览器 JIT 运行时（文件头无版本号；取自 https://cdn.tailwindcss.com ，沿用仓库 `cases/macos-light/vendor/tailwindcss.js`） | `vendor/tailwindcss.js` | MIT |
| Lucide icons | v1.96.0（文件头），官方 UMD 包（沿用仓库既有 `vendor/lucide.min.js`） | `vendor/lucide.min.js` | ISC |
| Inter | 400/500/600/700 latin，@fontsource/inter 5.0.16 | `vendor/fonts/inter-latin-{400,500,600,700}-normal.woff2` | SIL OFL 1.1（许可说明见 `vendor/LICENSES.md`） |

- **没有专用的桌面音乐播放器组件库**：播放器壳、封面、进度条（带拖拽/键盘的 slider）、队列/歌词面板
  均为手写原生 CSS + JS 原语；Tailwind 只承担实用布局类（flex/gap 等静态工具类），视觉层是引用
  CSS 变量的自写组件类。Lucide 提供全部图标（`data-lucide` + `lucide.createIcons({attrs:{'stroke-width':1.9}})`），
  无手绘 UI 图标。Inter 替代参考站专有的 SpotifyMixUI。
- 运行时零网络请求：CDP 实测 `performance.getEntriesByType('resource')` 中非 `file:` 资源为 `[]`；
  `document.images.length === 0`，无外链图片/字体/脚本；favicon 为 data URI。
- 控制台：0 个 error；只有 Tailwind Play CDN 自带的 "should not be used in production" warning
  （与仓库其它使用 Tailwind 运行时的案例一致）。

## 页面结构

- **顶栏 `.topbar`**（64px）：Overtone 渐变标记 + 名称；中部首页圆形按钮 + 胶囊搜索框（输入即跳转到
  Search 视图并过滤）；右侧移动端专用搜索按钮、主题切换、`MV Mira Vale` 用户胶囊、纯装饰窗口按钮
  （最小化/最大化/关闭，`aria-hidden`，无行为）。
- **左侧 `.sidebar`**（300px）：导航面板（Home / Search / Your Library）+ 库面板（筛选 chip
  All/Playlists/Tracks、6 个虚构歌单列表，点击进入歌单）。
- **主区 `main.main`**（可滚动，顶部带 `--main-top` 环境绿渐变到面板色）：
  - Home：问候语、6 个 quick tile、`Made for you` 5 张卡片（hover/focus 出现绿色播放键）、
    `Trending now` 8 行曲目列表。
  - Search：大搜索框、6 个浏览分类色块、结果（Songs 行 + Playlists 卡片）、空状态。
  - Library：歌单卡片网格 + 12 首曲目列表，受侧栏 chip 过滤控制。
  - Playlist：196px 封面 + `PLAYLIST` eyebrow + 44px 标题 + 描述/时长统计 + Play/Shuffle 按钮 + 8 行曲目。
- **队列/歌词面板 `.now-panel`**（320px，可开合）：Queue / Lyrics 两个 tab，Queue 显示 Now Playing
  卡片与 Next up 列表；Lyrics 显示 6 行歌词并按播放位置高亮（自动滚动居中）。
- **底部播放条 `.player`**（88px，常驻）：56px 封面、标题/歌手、收藏心；shuffle/prev/白底圆形 play/next/repeat；
  可点击可拖拽进度条（hover 出现把手、键盘 ←/→ ±5s、带 slider ARIA）；歌词/队列按钮；音量图标（三级）
  + 原生 range 音量。
- **移动端导航 `.mobile-nav`**（仅 ≤900px）：Home / Search / Library / Queue 四个标签。
- **移动端布局**（≤900px，实测 390×844）：侧栏 `display:none`，顶栏 56px，主区 `374px` 宽单列滚动
  （quick tile/卡片 2 列，曲目行改为封面 + 文字 + 时长三列），底部导航 52px，播放条压缩为 82px
  （`grid-template-areas: "meta controls" "progress progress"`，隐藏 shuffle/repeat/音量/收藏，进度条整行可拖）；
  队列/歌词面板变为覆盖主区的全屏面板（390×642，从 y=56 到 y=698）。

## 交互实测（CDP，真实鼠标/键盘事件）

- 点击列表行 `t5` → 当前曲目切为 `Midnight Ferris`、`Halcyon Drift`、`is-playing` 生效、
  `document.title` 同步为 `Midnight Ferris — Halcyon Drift · Overtone`；1.3s 后进度由 0:00 前进到 0:01。
- 进度条：鼠标点击 50% → `1:47`（aria-valuenow 107/214，填充 50%）；按住从 25% 拖到 75% → `2:40`、填充 75%；
  播放中 `ArrowRight` → +5s（1→6）。
- 播放控制：play/pause 切换 `aria-label`；next → `Paper Satellites`；prev → 回到上一首。
- 播放歌单：歌单页 Play 按钮 → 从 `Neon Meridian` 开始播放并按该歌单 8 首建立队列；卡片绿色播放键 →
  `Paper Satellites` 播放且不离开 Home（队列 4 项）。
- 队列/歌词：打开队列面板宽 320px，歌单上下文下 Next up 7 项；点队列项切歌；Lyrics tab 6 行歌词，
  1:47 时高亮 `I trace the glow of a neon meridian`、已过去 3 行。
- 搜索：输入 `halcyon` → 3 条结果（`t1,t5,t11`）；清空后显示 6 个 Browse 分类；点 `Chill` → 4 条结果；
  输入不存在关键词 → 空状态显示、结果区隐藏；顶栏搜索与搜索页输入框双向同步。
- 库：Home→Library 视图切换；chip `Tracks` → 隐藏歌单网格、仅显示 12 行曲目；点侧栏歌单 `Late Shift` →
  歌单页标题、描述、`8 songs · 29 min`、8 行。
- 其他：收藏心 `aria-pressed` true↔false 并同步列表心形；音量滑块 72→10 时音量图标降级到 1 级，点静音
  到 0 级（`Unmute`），再点恢复；shuffle/repeat `aria-pressed` 切换并影响 next/队列展示；`Space` 切换播放。
- 主题：点击 toggle → `light` 并写入 `atlas-theme:media-player`，reload 保持；清空存储后
  `prefers-color-scheme: dark/light` 分别解析为 `dark/light`。

## 验收结果（无头 Chromium 159，`file://` 直接打开）

- **五档无横向溢出**：1440×900 / 1280×800 / 1024×768 / 768×900 / 390×844 / 360×780 下
  `documentElement.scrollWidth == clientWidth`、`.main.scrollWidth == .main.clientWidth`，
  且 `.app/.shell/.topbar/.player/.mobile-nav/.now-panel` 均无内部横向溢出（`bad:{}`）。
  队列打开时 1440（main 788px）、1024（main 482px）、768（mobile）同样无溢出；移动端歌单页无溢出。
- **1440×900 深色首屏**：canvas `rgb(0,0,0)`；面板 `rgb(18,18,18)`，侧栏 300px、顶栏 64px、播放条 88px、
  圆角 8px；主标题 30px、栏目 22px；Inter；`remote: []`；`preview.png`/`preview-dark.png` 即此状态。
- **主题**：`preview-light.png` 为浅色（body `rgb(237,239,243)`、面板 `rgb(255,255,255)`、文字
  `rgb(17,20,24)`、accent `#0B8F53`）；`preview-dark.png` 为深色（accent `#2FE07F`）。
- **390×844**：`preview-390.png`（深色主主题）；sidebar `none`、mobile-nav `flex`（52px）、播放条 82px、
  grid areas `"meta controls" "progress progress"`、quick 列 `169px 169px`、卡片列 `168px 168px`、
  曲目行 `40px 232px 42px`。
- **字体**：`document.fonts.check('14px Inter') === true`；Inter 400/600/700 已加载（500 已本地提供，
  当前页面未使用到该字重）。
- **截图清单**：`preview.png`（1440×900 深色）、`preview-light.png`、`preview-dark.png`、
  `preview-390.png`（390×844 深色）；`refs/`：`ref-spotify-web-player.png`、`ref-spotify-download.png`、
  `ref-spotify-windows.png`、`ref-spotify-support-nowplaying.png`、
  `state-queue.png`、`state-lyrics.png`、`state-search.png`、`state-playlist.png`、
  `state-library-light.png`、`state-mobile-search.png`、`state-mobile-queue.png`、
  `state-mobile-playlist.png`。

## 已知限制

- 播放是纯 UI 模拟：不加载音频文件；进度由 200ms 计时器推进，播完按 repeat/队列上下文自动下一首。
- 参考站未登录时看不到底部播放条与队列/歌词面板，二者按官方支持页描述的功能语义与同一套实测面板
  token 自行构建；这是复原而非对官方桌面客户端的截图级复刻。
- 浅色主题为自拟派生（参考站没有浅色播放器界面），已在上文说明。
- Tailwind Play CDN 运行时会在控制台打印生产环境警告（非错误）。
- 未做 Prompt 的隔离子代理构建验证（本会话无子代理深度，交由主 agent 统一处理）。

## 可调分栏（2026-12-25）

桌面分栏可调：左侧栏（`--sidebar-w`，200px–40%）与 Now Playing 面板（`--now-w`，240px–45%）；面板未打开或 ≤900px 移动布局时分隔条随面板隐藏。持久化键 `atlas-split:media-player`。
