# shoelace — Shoelace 主从工具窗

虚构产品：**Halyard 资产台**（通用桌面主从工具窗：顶部工具栏 + 左列表 + 右检查器 + 状态栏）。页面内没有出现
Shoelace 品牌名/logo、参考站文案或图形；产品名、数据、文案均为本案虚构。主主题为**深色**（`preview.png` =
`preview-dark.png`），同时提供浅色主题（`preview-light.png`）。移动端（≤900px）为独立布局：列表是首页，
点条目进入详情页并带“返回列表”，顶栏折成两行。

## 参考来源（2026-12-24 实测，Chromium 159 headless，1440×900）

所有页面均直接打开并截图；截图为 `refs/ref-shoelace-*.png`。文档站会弹出 “Shoelace is now Web Awesome!”
迁移对话框（`<sl-dialog id="wa-dialog">`），截图前用 CDP 在页面里移除了该节点，未改页面其它内容。

| URL | 状态 | 观察到的内容 | 复用 |
| --- | --- | --- | --- |
| https://shoelace.style/ | 200 | 文档站自身即 Shoelace 组件（`sl-dialog`、`sl-dropdown`、`sl-badge`…）；页面左上显示版本 2.20.1；白色画布 + 左侧导航 + 顶栏 GitHub/Twitter/主题下拉（Light/Dark/System）；文档内容用系统字体（`--sl-font-sans`），按钮 4px 圆角、主色为 sky-600（`hsl(200.4 98% 39.4%)`） | 站点结构不照搬；采用“系统字体 + 4px 级圆角 + 单一蓝色主操作”的克制基调（本案把圆角映射到 4/6/10px） |
| https://shoelace.style/components/button | 200 | Variants：default/primary/success/neutral/warning/danger；Sizes：small/medium/large；`--sl-button-font-size-small: 0.75rem`、medium `0.875rem`、large `1rem`；圆角来自 `--sl-border-radius-medium: 0.25rem`；主按钮实心蓝 | 顶部“新建资产”主按钮、检查器的复制/停用/删除、对话框按钮、视图切换按钮组全部用 `sl-button` / `sl-button-group`；没有自绘按钮外观 |
| https://shoelace.style/components/input | 200 | `sl-input` 支持 small/medium/large、clearable、prefix/suffix 插槽、help-text；高度 token 为 small 1.875rem / medium 2.5rem / large 3.125rem；聚焦时 3px 主色 focus ring；背景 `--sl-input-background-color`（浅色 = neutral-0，深色 = neutral-0 翻转为 hsl(240 5.9% 11%)） | 顶部全局搜索使用 `sl-input`（small + clearable + prefix 放大镜图标）；对话框输入框沿用 `sl-input`，只换背景 token |
| https://shoelace.style/components/drawer | 200 | `sl-drawer` 从 end/start/top/bottom 滑入；可 `contained` 在容器内；自定义属性 `--size`、`--header-spacing`、`--body-spacing`、`--footer-spacing`；有 scrim 与 close 行为（Preventing the Drawer from Closing） | 查看但未在本案使用（移动端详情改为独立页，不用抽屉）；记录其滑入/遮罩动效与 z-index（drawer 700）顺序 |
| https://shoelace.style/components/tab-group | 200 | 标签页由 `sl-tab slot="nav" panel="…"` + `sl-tab-panel name="…"` 组成；激活态为蓝色下划线（截图中 General 下划线为主色）；自定义属性 `--indicator-color`（默认 primary-600）、`--track-color`（默认 neutral-200）、`--track-width`；支持 placement、closable、fixed scroll controls | 检查器“活动 / 历史”用 `sl-tab-group` + `sl-tab` + `sl-tab-panel`；把 `--indicator-color` 映射为 `--accent`、`--track-color` 映射为 `--line-soft`、`--track-width` 调为 2px（截图里比文档站更清晰） |
| https://shoelace.style/components/tree | 200 | `sl-tree` + `sl-tree-item` 层级列表；`selection="single|multiple|leaf"`；indent guides、懒加载、自定义展开图标、带图标条目 | 只参考其“细边线 + 行高亮”的列表组织方式；本案列表用按钮行实现（需要实时筛选/计数），未用 `sl-tree`（多级树不是本工具窗的核心） |
| https://shoelace.style/getting-started/themes | 200 | 主题按 `.sl-theme-{name}` 类作用域化（同时写 `:host`）；`sl-theme-light` / `sl-theme-dark` 是官方主题；主题即 CSS 自定义属性 + `::part`；内置主题也提供 `dist/themes/*.styles.js`（Lit CSSResult）；暗色可通过检测 `prefers-color-scheme` 或类切换 | 采用其“token 覆盖 + `::part` 微调”的做法；但本案不挂 `.sl-theme-dark` 类，而是遵循图鉴契约：`<html data-theme>` 为唯一真源，`html[data-theme="dark"]` 选深色配色，`body` 上重映射 `--sl-*` |
| https://shoelace.style/theming | 404 | 该路径不可达（官方主题文档在 `/getting-started/themes`），未作为依据 | — |

未使用的官方页面：其它组件文档未逐一打开；本案仅以上述页面为设计依据。

### 从参考中观察到的 token / 规格（来自实际打开的页面与包内 CSS）

- 字体：`--sl-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, …`，`--sl-font-mono: SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace`；字号阶 0.625 / 0.75 / 0.875 / 1 / 1.25 / 1.5 / 2.25 / 3rem；字重 300 / 400 / 500 / 600 / 700 等；行高 1 / 1.4 / 1.8 / 2.2 / 2.6。
- 圆角：`--sl-border-radius-small: 0.1875rem`、`medium: 0.25rem`、`large: 0.5rem`（文档站按钮为 4px）。
- 间距阶：0.125 / 0.25 / 0.5 / 0.75 / 1 / 1.25 / 1.75 / 2.25 / 3 / 4.5rem。
- 阴影：light `--sl-shadow-small: 0 1px 2px hsl(240 3.8% 46.1% / 12%)`、large `0 2px 8px …/12%`；dark large `0 2px 8px rgb(0 0 0 / 24%)`。
- 动效：`--sl-transition-fast: 150ms`、`--sl-transition-medium: 250ms`（tab 指示条 translate/width、dialog 淡入、drawer 滑入）。
- 中性色：light 用 gray 200–900（`hsl(240 …)` 冷灰）；dark 把 `neutral-0` 翻成 `hsl(240, 5.9%, 11%)`、`neutral-1000` 翻成白色，主色仍是 sky。
- 层级：drawer 700 / dialog 800 / dropdown 900 / toast 950 / tooltip 1000。
- 焦点环：`--sl-focus-ring-color` 默认主色、宽 3px。

### 复用到本案的部分

- 组件全部为真实 Shoelace Web Components：`sl-button`、`sl-button-group`、`sl-input`、`sl-select`/`sl-option`、`sl-badge`、`sl-tag`、`sl-icon`、`sl-tooltip`、`sl-tab-group`/`sl-tab`/`sl-tab-panel`、`sl-dialog`、`sl-alert`（toast）。没有手绘的按钮/输入框外壳。
- 圆角按 Shoelace 的 small/medium/large 映射为 4 / 6 / 10px；列表行 6px；徽标/标签胶囊 999px；对话框 10px。
- 字号阶沿用主题默认（small 0.875rem / x-small 0.75rem 等），页面正文基线 14px、列表名 13.5px、行副文 12px、状态时间 11.5px；编号等用等宽字体。
- 焦点环、输入框 focus 边框、主色按钮均来自 Shoelace token，没有另写规则。
- 背景、边框、文字、选中态、状态色是本案自定的中性色板（见 `index.html` 的 `:root` / `html[data-theme="dark"]`），通过 body 重映射给 Shoelace。

## Vendored 库

- 包：`@shoelace-style/shoelace` **2.20.1**（npm 最新版；`https://registry.npmjs.org/@shoelace-style/shoelace/-/shoelace-2.20.1.tgz`），许可 **MIT**（Copyright (c) 2020 A Beautiful Site, LLC，见 `vendor/LICENSE.md`）。
- 打包工具：`esbuild 0.25.10`（仅构建期使用，未放入 vendor）。
- 本地文件（`cases/shoelace/vendor/`）：
  - `shoelace.iife.js`（201,873 B）：只注册了本案用到的组件（icon、button、button-group、input、select、option、badge、tag、tooltip、tab-group、tab、tab-panel、dialog、alert），并导出 `Shoelace.setBasePath`、`Shoelace.registerIconLibrary`。
  - `shoelace-light.css`（19,536 B）、`shoelace-dark.css`（19,432 B）：官方两份主题 token 的原文，原样留存。页面只加载 `shoelace-light.css` 作为基础 token 集；`shoelace-dark.css` 仅作对照保留（深色由 `html[data-theme="dark"]` + body 上的 token 重映射实现，不切 `.sl-theme-dark` 类）。
  - `shoelace-icons.js`（25,602 B）：从包内 `cdn/assets/icons/` 复制的 46 个 SVG，压成 `window.SHOELACE_ICONS` 映射（`shoelace.iife.js` 不包含图标）。
  - `assets/icons/*.svg`：同一批 SVG 原文件（搜索、过滤、加号、关闭、复制、设备类型图标等）。
  - `LICENSE.md`：Shoelace 的 MIT 许可原文。
- 构建命令（在 `/tmp/sl-build`，`npm i @shoelace-style/shoelace@2.20.1 esbuild@0.25.10` 后）：

  ```
  # entry.js 依次 import 上述组件的 dist/components/<name>/<name>.js，
  # 并 export { setBasePath }、export { registerIconLibrary }
  npx esbuild entry.js --bundle --format=iife --global-name=Shoelace \
    --minify --target=es2020 --legal-comments=none \
    --outfile=<repo>/cases/shoelace/vendor/shoelace.iife.js
  ```

- 为什么 IIFE：`file://` 下裸 ESM 会被 CORS 拦截；页面以 `<script src="./vendor/shoelace.iife.js" data-shoelace="./vendor">` 直接执行，无模块加载器、无构建步骤。
- 图标为何走 data URL：Shoelace 的默认图标库用 `fetch()` 读 `assets/icons/<name>.svg`，在 `file://` 下同样被 CORS 拦截（实测控制台报 `Access to fetch at 'file:///…/assets/icons/search.svg' … blocked by CORS`）。因此页面加载 `vendor/shoelace-icons.js` 后调用 `Shoelace.registerIconLibrary('local', { resolver })`，把图标 SVG 作为 `data:image/svg+xml,…` URL 交给 `sl-icon`（与 Shoelace 自带 `system` 图标库相同的机制）；页面上所有自用 `<sl-icon>` 都带 `library="local"`。Shoelace 组件内部的 system 图标本身就是 data URL，无需改动。实测运行时外部请求 0 条、控制台错误 0 条。
- 主题契约的实现：
  - `<head>` 内联脚本先读 `localStorage["atlas-theme:shoelace"]`，否则读 `matchMedia('(prefers-color-scheme: dark)')`，写入 `<html data-theme>`。
  - 两个配色块：`:root{…}` 与 `html[data-theme="dark"]{…}`，变量同名（`--bg`、`--surface`、`--text`、`--muted`、`--accent`、`--border`、`--n0…--n1000` 等）。
  - 组件规则全部用变量，不写 hex（唯一的 hex 都在两个 token 块里；`--on-danger` 之类的反色也定义在 token 块里）。
  - Shoelace 在 `:root` 注入整套 token；按 AGENTS.md 的提示，把 `--sl-color-*`、`--sl-font-*`、`--sl-shadow-*` 以及**由颜色派生的 token** 重新声明在 `body` 上（更窄的 scope）：`--sl-input-background-color`、`--sl-input-border-color*`、`--sl-input-color*`、`--sl-panel-*`、`--sl-tooltip-*`、`--sl-overlay-background-color`、`--sl-focus-ring-*` 等。原因是这些派生 token 在官方 `light.css` 的 `:root` 上已完成 `var()` 求值（例如 `--sl-input-background-color: var(--sl-color-neutral-0)` 在 `:root` 处解析成白色），只覆盖 `--sl-color-neutral-0` 不会让 select 背景变深；实测最初深色主题下 `sl-select` 的 combobox 背景仍是 `rgb(255,255,255)`，补齐 body 上的派生 token 后才变为 `rgb(26,30,36)`。
  - 用浏览器实际检查计算值（见下方验收数字），不依赖源码顺序。
- 许可与版权：页面注释与 `notes.md` 记录 Shoelace 2.20.1（MIT），未改动其源码；主题 CSS 仅原样复制。

## 页面结构（cases/shoelace/index.html）

1. `<header class="topbar">`：`H` 字标 + “Halyard / 资产台”；全局搜索 `sl-input`（small、clearable、放大镜前缀）；`sl-select` 状态筛选（全部/在线/离线/维护中/待部署）；`sl-button-group` 视图切换（详细/紧凑）；`sl-button variant="primary"` 新建资产；`[data-theme-toggle]` 主题按钮（真实 `aria-label` 随主题翻转）；装饰性窗口按钮（最小化/最大化/关闭，`aria-hidden`，不可聚焦）。
2. `.workspace`：左 `list-pane`（列表头：标题、`共 N 项`/`匹配 M / N 项`、排序 `sl-select`（最近更新/按名称/按状态）；`#rows` 行：类型图标、名称、编号 · 位置、标签、状态 `sl-badge`、更新时间；选中行 `aria-current="true"`，左侧 3px 强调条）→ `#splitter`（`role="separator"`，指针拖拽 + ←/→ 键盘，宽 300–58% 且保留 ≥420px 详情）→ 检查器（标题区：类型 · 编号、名称、状态徽标 + 标签 + 更新时间、操作按钮组（收起检查器/复制编号/停用|启用/删除）；属性行两列；`sl-tab-group`：活动 / 历史）→ 折叠后的 `reopen-rail`（竖排“检查器”按钮，列表占满剩余宽度）。
3. `<footer class="statusbar">`：左“14 项资产 / 筛选后 N 项”，中“已选：…”，右“本地快照 · 离线可用 / v1.8.0”。
4. 两个 `sl-dialog`（新建资产：名称、类型、初始状态、安装位置、负责人 + 空名称校验；删除确认），`#toastStack` 里的 `sl-alert`（`open=true` + duration=2200，`sl-after-hide` 自移除）。
5. 移动端（≤900px）：工具栏变两行网格（品牌 + 主题 + 新建；搜索 + 状态筛选），视图切换/装饰按钮/分栏条隐藏；`.app[data-pane]` 控制列表 / 详情单页显示，详情页顶部有“返回列表”；属性行单列；历史行改为两列（时间换行）。

初始数据 14 条虚构资产（网关设备/传感器/显示终端/工作站/网络设备/控制器/摄像头/主机等），人数、位置、序列号、IP 均为虚构。

## 真实交互

搜索（真实键入后 1 条命中、可清空）、状态筛选（真实点开下拉并选项）、排序、详细/紧凑视图切换（行高 88px → 48.5px）、切换选中项更新详情（名称、徽标、属性、活动/历史、当前行）、活动/历史标签页、拖拽分栏（384px → 504px）、键盘调分栏（←→）、折叠检查器（详情隐藏、列表占满 1400px、右侧 40px 重新展开条）、启用/停用（详情与列表徽标同步为“已停用”，追加事件与历史）、复制编号（剪贴板 + 降级 + toast）、新建资产（校验空名称；成功后 15 条、选中 HY-0177）、删除资产（确认后回到 14 条并顺延选中）、主题切换 + localStorage 持久化、移动端列表↔详情返回。

## 真实验收数字（CDP 9348，Chromium 159，2026-12-24）

- 横向溢出（`documentElement.scrollWidth <= clientWidth`，深色）：1440→1440/1440、1280→1280/1280、1024→1024/1024、768→768/768、390→390/390；无越界元素。移动端详情页 390→390/390。
- 控制台错误 0；非 `file://` / `data:` 网络请求 0。
- 计算值（深色）：`body --sl-color-neutral-0` = `#1A1E24`，`:root --sl-color-neutral-0` 仍为 `hsl(0, 0%, 100%)`（证明 body 窄 scope 覆盖生效）；`--sl-color-primary-600` = `#5C93F0`；主按钮背景 `rgb(92, 147, 240)`；搜索框内层输入 `rgb(39, 46, 54)`；select combobox `rgb(26, 30, 36)`、边框 `rgb(59, 67, 80)`；详情面板 `rgb(22, 26, 31)`；`--radius-md` 6px。
- 计算值（浅色）：`body --sl-color-neutral-0` = `#FFFFFF`；`--sl-color-primary-600` = `#3B6FD4`；主按钮背景 `rgb(59, 111, 212)`、文字 `rgb(255, 255, 255)`；搜索框 `rgb(239, 241, 244)`；select combobox `rgb(255, 255, 255)`、边框 `rgb(210, 215, 222)`；详情面板 `rgb(251, 251, 252)`。
- 主题：点击 `[data-theme-toggle]` 后 `data-theme=light`、`localStorage["atlas-theme:shoelace"]=light`，reload 后仍为 light；清空 storage + `prefers-color-scheme: dark` → `dark`，切 light → `light`。
- 交互：搜索“冷链”→ 1 条（`匹配 1 / 14 项`）；筛选“维护中”→ 2 条（`匹配 2 / 14 项`，状态栏“筛选后 2 项”）；详细行高 88px，紧凑 48.5px；拖拽后列表 504px / 详情 935px；折叠后列表 1400px、rail 起点 1400px / 宽 40px；停用后详情徽标与列表徽标均为“已停用”，首条事件“已停用该资产”，按钮变“启用”；toast 文案“已复制编号 HY-0145”；新建 → 15 条、`HY-0177`、标题“测试新设备 A1”、徽标“待部署”；删除 → 14 条、选中回退为“仓储网关 · 3F”。
- 移动端（390×844，`mobile:true`）：顶栏高 91px（两行；新建按钮 54px 宽）；初始列表可见、详情 `display:none`、分栏条隐藏；点第 2 行 → 详情显示、列表隐藏、标题“展厅导览屏 A”、“返回列表”按钮可见；返回后列表恢复、选中保持；新建对话框面板宽 366px（视口 390）。
- 截图（2026-12-24，CDP `Emulation.setDeviceMetricsOverride` 精确视口）：`preview.png`（= `preview-dark.png`，1440×900 深色首屏，md5 相同）、`preview-light.png`（1440×900）、`preview-dark.png`（1440×900）、`preview-390.png`（390×844 深色列表首页）；`refs/state-compact.png`（紧凑视图 + 历史标签页，深色）、`refs/state-dialog.png`（新建资产对话框，浅色）、`refs/state-filter.png`（状态筛选“维护中”，深色）、`refs/state-collapsed.png`（折叠检查器，浅色）、`refs/state-mobile-detail.png`（390 移动端详情）；参考站截图 `refs/ref-shoelace-{home,button,input,drawer,tab-group,tree,themes}.png`（1440×900，2026-12-24）。

### 两种主题对照的参考

- 浅色主题：对照 `shoelace.style` 文档站浅色页面截图（`ref-shoelace-home/button/input/tab-group/tree.png`）与包内 `light.css` 的浅色 token：白色表面、冷灰中性阶、sky 主色、4px 圆角、头发丝边框。
- 深色主题：对照官方 Themes 文档（`ref-shoelace-themes.png`）的暗色主题说明与包内 `dark.css`（`neutral-0` 翻转为 `hsl(240, 5.9%, 11%)`、`neutral-1000` 翻转为白色，阴影加重、主色保持），本案用同等的“表面/边框/文字反相 + 单一主色”结构，但色相改为中性石板灰（不照搬 Shoelace 默认灰）。
- 两套主题共享同一套组件结构与规则；仅两个 token 块不同。

## 未验证 / 降级项

- 未按 AGENTS.md 的 “Validating a prompt” 用隔离空目录的独立子代理从 prompt 复建对比（当前为受限子代理会话，无法再派生代理）；prompt 只做了长度（1594 字符）、结构（三段：机制 / `Reference stack:` / `Suggested palette:`）与链接 HTTP 200 校验（`https://github.com/shoelace-style/shoelace`、`https://esbuild.github.io/`）。
- 未在真实手机上验证；390/768 为 CDP 设备模拟（`mobile:true`）。剪贴板写入只在 Chromium headless 下走 `execCommand` 降级路径并验证 toast，未验证系统剪贴板实际内容。
- 根 `index.html`、`README.md`、`AGENTS.md` 及其它 `cases/` 未改动（按任务要求）；图鉴入口 JSON 只写入 `/tmp/atlas-entry-shoelace.json`。

## 可调分栏（2026-12-25）

桌面分栏可调：列表与检查器之间的分隔条（`--list-w`，300px–58%，检查器保留 ≥420px）；检查器收起或 ≤900px 移动布局时隐藏。与图鉴统一规范对齐：方向键 16px（Shift 64px）、双击复位、持久化键 `atlas-split:shoelace`。
