# spectrum — Adobe Spectrum 创意页面搭建器

虚构产品：**Kiln Studio** 的品牌页工坊，项目「Autumn Edit — 品牌首页」。页面里没有 Adobe 品牌名、logo、参考站文案或图形；产品名、项目数据、文案和画布里的海报与商品图形均为本案虚构，海报由 CSS 渐变与几何形状绘制。主主题为**深色**（`preview.png` = `preview-dark.png`），同时提供浅色主题（`preview-light.png`）。桌面端为三栏编辑器；`<= 960px` 为独立移动端布局：画布铺满 + 底部「图层 / 设计」停靠栏与半高面板。

## 参考来源（2026-12-28 实测，Chromium 159 headless，1440×900）

| URL | 状态 | 观察到的内容 | 复用 |
| --- | --- | --- | --- |
| https://opensource.adobe.com/spectrum-web-components/ | 200 | SWC 文档站自身使用 Spectrum Web Components；顶栏可切换 System / Color / Scale / Direction；左导航 + 白色内容区；正文与组件字体栈 `adobe-clean, "Adobe Clean", "Source Sans Pro", -apple-system, …`；示例 `sp-button variant="accent"` 为蓝色胶囊按钮（文档站经典 `spectrum` 主题：accent `rgb(2,101,220)`，`--spectrum-corner-radius-100: 4px`，g1–g9 灰阶 `#FFF → #000`，字号 14/16/18/20/22/32/40px）。截图 `refs/ref-swc-home.png` | 记录文档站与组件页的真实观感；确认 `sp-button` 胶囊造型、组件注册方式与字体回退栈；本案的排版使用其开源回退字体 Source Sans 3 |
| https://opensource.adobe.com/spectrum-web-components/components/button/ | 200 | `sp-button` 页面：NPM 1.12.6；live example 中 `Test Button` 为蓝色胶囊；文档说明按钮的 emphasis / loudness 层级；页面上方有绿色链接 API deprecated 提示（link 属性已弃用，改用 `spectrum-Button` 类）。截图 `refs/ref-swc-button.png` | 顶栏「发布」使用 `sp-button variant="accent"`，「预览 / 取消」使用 `variant="secondary"` 胶囊按钮，不手绘按钮外观 |
| https://opensource.adobe.com/spectrum-web-components/components/action-button/ | 200 | `sp-action-button` 页面：图标按钮与 quiet / selected 组合；页面同样提示链接 API 弃用。截图 `refs/ref-swc-action-button.png` | 顶栏撤销 / 重做、设备切换、主题切换、检查器对齐组与重置按钮均用 `sp-action-button`（quiet + `slot="icon"`） |
| https://opensource.adobe.com/spectrum-web-components/components/color-area/ | 200 | `sp-color-area` 页面（NPM 1.12.6）：描述为同时选择两个颜色属性，常与 color slider / color wheel 组合成完整取色器；使用命令 `yarn add @spectrum-web-components/color-area` 与副作用导入。截图 `refs/ref-swc-color-area.png` | 取色浮层使用 `sp-color-area` + `sp-color-slider` 组成真实 Spectrum 取色器 |
| https://opensource.adobe.com/spectrum-web-components/components/swatch/ | 200 | `sp-swatch` 页面（NPM 1.12.6）：小色块样本，支持 color / border / rounding / shape 等属性；文档说明 `sp-swatch-group` 需显式 `selects` 才有单选/多选语义与 change 事件。截图 `refs/ref-swc-swatch.png` | 取色浮层与「素材」页的品牌色板使用 `sp-swatch-group selects="single"` + `sp-swatch` |
| https://spectrum.adobe.com/ | 200 | Spectrum 2 Hub 首页：浅灰画布 `#F7F7F7`、悬浮圆角侧栏卡片、超大半粗黑标题、胶囊按钮（黑色 Sign in / 蓝色 What's new）、图文卡片大圆角；字体 `adobe-clean-spectrum-vf, "Adobe Clean Spectrum VF", "Trebuchet MS"`（专有字体）。截图 `refs/ref-spectrum-home.png` | 记录 Spectrum 2 的品牌语气与圆角卡片语言；本案采用其官方开源实现 `spectrum-two` 主题 token，不复制 Hub 的版式与专有字体 |
| https://spectrum.adobe.com/foundations/color/colors | 200 | Colors 基础页（浅色：`#F7F7F7` 画布、白色文档卡片、圆角插画卡）；点击右上角明暗切换按钮后整页切换为**纯黑画布 + 深灰卡片** 的真实深色模式。截图 `refs/ref-s2-colors.png`、`refs/ref-s2-colors-dark.png` | 用作浅色 / 深色两套主题的参考站依据：深色不是简单反相，而是更深的中性底 + 提亮的强调色；本案深色使用 `#111111` 画布 / `#1B1B1B` 面板 / 更亮的蓝色强调 |
| https://spectrum.adobe.com/foundations/color/grays | 200 | Grays 基础页：中性灰阶的层级说明与文档壳布局。截图 `refs/ref-s2-grays.png` | 对照 Spectrum 2 灰阶的角色分工（层次表面、弱化文字、发丝边框） |
| https://spectrum.adobe.com/web/rsp/components/button | 200 | Spectrum 2 Web (RSP) Button 文档页：浮动圆角双栏文档壳、`FillStyle / Size / Variant / StaticColor` 等组件选项面板（`fill`、`M`、`primary`）。截图 `refs/ref-s2-button.png` | 确认 Spectrum 2 的按钮层级与文档壳比例；本案只借鉴系统规范，不复制页面 |
| https://spectrum.adobe.com/web/rsp/components/color-area | 200 | Spectrum 2 Color area 文档页：组件说明与实时属性面板（`ColorSpace=rgb` 等）。截图 `refs/ref-s2-color-area.png` | 佐证取色器是 Spectrum 2 的标志性交互；本案把真实 SWC 取色组件放进检查器浮层 |
| https://spectrum.adobe.com/web/rsp/components/action-button | 200 | Spectrum 2 Action button 文档页：图标按钮规范与属性面板。截图 `refs/ref-s2-action-button.png` | 对照工具栏与检查器图标按钮的 quiet / selected 用法 |

不可达的旧路径：`https://spectrum.adobe.com/page/button/` 与 `https://spectrum.adobe.com/page/color-area/` 返回 404（新站文档已迁到 `/web/rsp/components/...`），未作为依据。Spectrum Hub 的 `Adobe Clean Spectrum VF` 与 SWC 文档站的 `Adobe Clean` 都是专有字体，不随本案分发。

### 从官方库与参考中实测的 token / 规格

在 Chromium 中直接读取 vendored `sp-theme`（`system="spectrum-two"`）的计算值，并对照 Spectrum 2 文档页（2026-12-28）：

- **浅色（spectrum-two）**：`gray-25 #FFFFFF`、`gray-50 #F8F8F8`、`gray-75 #F3F3F3`、`gray-100 #E9E9E9`、`gray-200 #E1E1E1`、`gray-300 #DADADA`、`gray-400 #C6C6C6`、`gray-500 #8F8F8F`、`gray-600 #717171`、`gray-700 #505050`、`gray-800 #292929`、`gray-900 #131313`、`gray-1000 #000000`；`accent-background-color-default #3B63FB`、hover/down `#274DEA`；`background-base #FFFFFF`、`layer-1 #F8F8F8`、`layer-2 #FFFFFF`；`positive #05834E`、`notice #C24E00`、`negative #D73220`；圆角 `8px / 10px`；字号阶 `14 / 16 / 18 / 20 / 22 / 25 / 32 / 40px`；间距阶 `8 / 12 / 16 / 24px`。
- **深色（spectrum-two）**：`gray-25 #111111`、`gray-50 #1B1B1B`、`gray-75 #222222`、`gray-100 #2C2C2C`、`gray-200 #323232`、`gray-300 #393939`、`gray-400 #444444`、`gray-500 #6D6D6D`、`gray-600 #8A8A8A`、`gray-700 #AFAFAF`、`gray-800 #DBDBDB`、`gray-900 #F2F2F2`、`gray-1000 #FFFFFF`；`accent-background-color-default #4069FD`、hover/down `#345BF8`、accent content `#5681FF`；`background-base #111111`、`layer-1 #1B1B1B`、`layer-2 #222222`；`positive #099D59`、`notice #E06400`、`negative #FC432E`。
- 文档站默认的经典 `spectrum` system（`accent #0265DC`、`corner-radius 4px`）也有所记录，但本案采用当前的 **Spectrum 2** 体系，因为 Spectrum 官网、RSP 组件页与 SWC 1.12.6 的 `spectrum-two/` 主题都以它为准。
- 组件实测（vendored 1.12.6）：`sp-button` 默认高度 32px、胶囊形；`sp-action-button` 图标按钮 32×32 / 小号 24px；`sp-picker`、`sp-textfield`、`sp-search` 默认中小号 32px / 小号 24px；`sp-dialog` 在 `dismissable` 时会隐藏 `slot="button"` 的按钮组（源码 CSS 确认），所以发布对话框改用 `sp-dialog` 的非 dismissable 形态 + 自定义遮罩，并保留取消按钮。
- 字体：SWC 主题栈是 `adobe-clean, "Adobe Clean", "Source Sans Pro", -apple-system, …`；Adobe Clean 专有，不能分发，因此本案用 Adobe 开源、同为 OFL 的 **Source Sans 3**（UI 与横排控件）与 **Source Serif 4**（画布内品牌标题）作为可见字体，并在 `sp-theme` 上覆写 `--spectrum-sans-font-family-stack`；浏览器计算值确认 `sp-button` 等组件已使用 Source Sans 3。中文均由系统 CJK 字体回退（Noto Sans CJK / PingFang 等）。无衬线 + 衬线的组合也贴合画布内「编辑衬线 / 现代无衬线」的字体切换。

### 复用到本案的部分

- 所有控件与覆盖层都用真实 `@spectrum-web-components/*` 1.12.6：`sp-theme`、`sp-button`、`sp-action-button`、`sp-action-group`、`sp-picker`、`sp-menu-item`、`sp-textfield`、`sp-search`、`sp-slider`、`sp-color-area`、`sp-color-slider`、`sp-swatch`、`sp-swatch-group`、`sp-tabs`、`sp-tab`、`sp-badge`、`sp-status-light`、`sp-checkbox`、`sp-field-label`、`sp-dialog`、`sp-toast`、`sp-tooltip`、`sp-sidenav` 注册但页面未用、`sp-action-menu` 注册但未用；图标用 `icons-workflow` 的 S2 变体。
- 页面级角色变量 `:root`（浅色）与 `html[data-theme="dark"]`（深色）两组同名的 `--bg / --panel / --panel-2 / --canvas-bg / --text / --accent / --border / …` 直接采用上面实测的 Spectrum 2 值；三栏框架、画布点阵底、检查器、取色浮层、发布对话框遮罩和移动端底部面板的 CSS 都只引用这些变量。`sp-theme` 的 `color` 属性由 `html[data-theme]` 同步，组件内部 token 由官方主题片段负责。
- 取色浮层：`sp-color-area`（饱和度 × 明度）+ `sp-color-slider`（色相）+ `sp-textfield` HEX 输入 + `sp-swatch-group selects="single"` 品牌色板；拖动、色相滑条、HEX 与色块都会实时更新选中元素的 CSS 自定义属性，并同步回画布。
- 画布里的品牌页是虚构内容：公告条、衬线大标题、说明、胶囊 CTA、几何海报、三栏商品卡与页脚；`container-type: inline-size` + `container-name: artboard` 使画板在 `<=560px` 内自动切为单栏（设备切换与移动端都生效）。

## 外部库与本地路径（全部 vendored，运行时不发网络请求）

- **@spectrum-web-components/*** **1.12.6**（Apache-2.0，Lit 3 驱动的原生 Web Components，无框架绑定；npm 2026-11-09 更新）。引入包：`theme`、`button`、`action-button`、`action-group`、`picker`（使用 `sync/sp-picker.js` 静态入口）、`textfield`、`search`、`slider`、`color-area`、`color-slider`、`swatch`、`tabs`、`card`、`thumbnail`、`menu`、`dialog`、`toast`、`tooltip`、`popover`、`field-label`、`help-text`、`checkbox`、`switch`、`divider`、`progress-bar`、`badge`、`status-light`、`sidenav`、`action-menu`（`sync/` 入口）、`asset`、`field-group`、`number-field`、`icons-workflow`（引入 58 个图标，页面只使用在 S2 中有变体的图标）。用 Bun 1.4.5 以 `NODE_ENV=production bun build entry.js --format=iife --minify` 打包为 `vendor/spectrum-wc.iife.js`（约 1.6 MB，包含全部依赖与图标，`file://` 可直接加载）。许可证见 `vendor/LICENSE-spectrum-web-components.txt`（Apache-2.0，从 adobe/spectrum-web-components 仓库获取）。注意：图标元素在 `sp-theme system="spectrum-two"` 内会自动选 S2 变体，缺 S2 变体的图标（如 `moon`、`page-rule`）会渲染成占位图标，因此主题切换使用 `brightness-contrast` / `light`，图层图标使用 `file` / `layers` / `artboard` / `star` 等有 S2 变体的图标。
- **@fontsource-variable/source-sans-3**（SIL OFL 1.1）→ `vendor/fonts/source-sans-3-latin-wght-normal.woff2`（29 KB，可变字重 200–900）+ `vendor/fonts/LICENSE-source-sans-3.txt`。
- **@fontsource-variable/source-serif-4**（SIL OFL 1.1）→ `vendor/fonts/source-serif-4-latin-wght-normal.woff2`（51 KB，可变字重 200–900）+ `vendor/fonts/LICENSE-source-serif-4.txt`。
- 选择理由：Spectrum 组件是唯一能给出官方 Spectrum 2 外观与取色交互的成熟实现（框架无关、Apache-2.0、仍在维护）；字体选择 Adobe 开源的 Source 超家族作为专有 Adobe Clean 的可见替代。布局、拖拽分隔条、画布品牌页与状态逻辑用少量原生 CSS/JS 手写（没有引入额外的框架或布局库，因为本案需要 `file://` 无构建运行，且三栏分隔有共享 helper 可直接复用）。

## 页面结构（Kiln Studio · Autumn Edit — 品牌首页）

- 顶栏 56px：Kiln 品牌标记 + 项目 chip（Autumn Edit / 品牌首页）、保存状态（`已保存` / `保存中…`）、撤销 / 重做（`sp-action-button` + `sp-tooltip`）、设备切换（`sp-action-group selects="single"`：桌面 / 平板 / 手机）、主题切换 `data-theme-toggle`（`sp-action-button`）、预览（`sp-button secondary`）、发布（`sp-button accent`）。
- 三栏工作区 `#workspace`（CSS grid：`var(--left-w, 264px) 6px minmax(0,1fr) 6px var(--right-w, 296px)`）：
  - 左面板 `#leftPanel`：`sp-tabs`「图层 / 素材」；图层页有 `sp-search` 搜索框与按 `heroTitle / heroDesc / heroButton / heroImage / features / footer` 组织的图层树（选中高亮、点击联动画布与检查器）；底部「添加区块」按钮（`sp-button secondary`，插入「用户评价」后禁用）。素材页有可选中的品牌色板（点按复制 HEX 并弹 Toast）、字体搭配卡与当前页面卡。
  - 左分隔条 `#splitterLeft.atlas-splitter[data-split="left"]`：`role="separator"`、`aria-orientation="vertical"`、`tabindex="0"`、`data-var="--left-w"`、`data-min="220"`、`data-max="30%"`、`data-reserve="560"`、`data-mq="(min-width: 961px)"`。
  - 中间画布 `.canvas`：点阵底 + `.canvas-scroll`（内部滚动）；元信息条显示当前设备；`#artboard` 为 720 / 560 / 340px（桌面 / 平板 / 手机设备预览），`container-name: artboard` 在 `<=560px` 时把品牌页折成单栏；底部状态条显示页面名、设备尺寸与缩放（80/90/100/110/120%，`sp-action-button` −/+）。
  - 右分隔条 `#splitterRight.atlas-splitter[data-split="right"]`：`data-var="--right-w"`、`data-min="250"`、`data-max="32%"`、`data-reserve="560"`、`data-mq="(min-width: 961px)"`。
  - 右面板 `#rightPanel`：已选中元素名 + `sp-badge`；按选中类型显示「文字内容」（`sp-textfield`）、「排版」（字体 / 字重 `sp-picker`、字号 `sp-slider` + 数值、对齐 `sp-action-group`）、「颜色」（每行是色块 + HEX 按钮，点开 `#colorPop` 取色浮层）、「主图」（构图 `sp-picker`：拱门 / 落日 / 涟漪）与「圆角」（`sp-slider`）；底部 `sp-status-light`「自动保存已开启」+ 重置当前元素图标按钮。
- 浮层：固定定位取色浮层 `#colorPop`（`sp-color-area`、`sp-color-slider`、`sp-textfield`、`sp-swatch-group`，桌面贴近检查器定位，移动端贴底）；发布对话框 `#publishModal`（`.modal-scrim` + `sp-dialog` + 环境 `sp-picker` + `sp-checkbox` + 取消 / 发布按钮）；底部 `sp-toast` 通知区。
- 移动端（`<= 960px`）：顶栏精简为品牌 + 主题切换 + 预览 + 发布；画布铺满并隐藏分隔条与三栏面板；底部 48px 停靠栏有「图层」「设计」两个 `sp-action-button` 与当前选中标签，点按后在画布上方弹出半高面板（复用 `#leftPanel` / `#rightPanel`）；选中画布元素会自动切到「设计」面板；预览模式隐藏停靠栏与面板。
- 分隔条行为（页面底部内联 helper，`atlas-split:spectrum`）：指针拖拽、方向键 16px / Shift 64px、双击重置、按 `data-min / data-max / data-reserve` 与容器宽度钳制；只在 `(min-width: 961px)` 匹配时恢复存储尺寸，窄屏清除行内变量；预览模式隐藏分隔条与面板但保留已存宽度。

## 主题（两套完整主题）

- 契约：`<html data-theme="light|dark">` 是唯一真源；`<head>` 内联脚本在首屏前按 `localStorage["atlas-theme:spectrum"]` → `prefers-color-scheme` 解析；`#themeToggle` 带 `data-theme-toggle`，点击翻转并持久化；`#appTheme` 的 `color` 属性与 `html[data-theme]` 同步，组件内部 token 由 `sp-theme` 的 `spectrum-two/theme-light.js` 与 `theme-dark.js` 提供。
- 角色变量：`:root`（浅色）与 `html[data-theme="dark"]`（深色）是两组同名的 `--bg / --panel / --panel-2 / --canvas-bg / --text / --text-2 / --muted / --faint / --border / --accent / --accent-soft / --sel / --shadow / --scrim / --grid-dot …`，组件 CSS 只引用变量，不在组件里写死 hex。画布内的品牌页使用独立的 `--c / --cl / --btn-bg / --art-bg / --art-accent / --feat-bg / --foot-bg …` 自定义属性，由右侧检查器实时修改；它在明暗主题下保持同一套暖色品牌配色（只有画布外的工具外壳随主题变）。
- 主题检查：浅色对照 Spectrum Hub 首页 / Colors 页 / SWC 文档站（`ref-spectrum-home.png`、`ref-s2-colors.png`、`ref-swc-home.png`）；深色对照 Spectrum 2 Colors 页的真实深色截图 `ref-s2-colors-dark.png` 与 vendored `spectrum-two/theme-dark` token 计算值；两套均在 Chromium 中渲染并检查对比度与控件可读性。`preview.png` / `preview-dark.png` 为 1440×900 深色，`preview-light.png` 为同屏幕浅色，`preview-390.png` 为 390×844 深色移动端。
- 字体覆写：`sp-theme` 上声明 `--spectrum-sans-font-family-stack: var(--font-sans)`，把组件字体指向本地 Source Sans 3；在浏览器里读取 `sp-button` 的 computed `font-family` 确认为 `"Source Sans 3", …`。覆写放在 `#appTheme` 作用域而非 `:root`，避免与宿主样式竞争。

## 交互与验收（2026-12-28，Chromium 159 headless，`file://` 直接打开）

已实测：

- 页面无运行时网络请求（仅加载 `./vendor/spectrum-wc.iife.js`、本地字体与页面自身），无 console error / pageerror；`sp-theme` 等组件正常升级。
- 画布 / 图层双向选中：点击 `heroDesc`、`heroButton`、`heroImage`、`features`、`footer` 或画布对应元素会更新左图层高亮、画布选中描边（`data-selected` + `outline`）与右检查器标题 / 字段显隐；选中后检查器内容分别为文本、排版、颜色、主图、圆角等正确子集。
- 文本编辑（`sp-textfield` input）实时更新画布按钮 / 标题文字；字号、圆角 `sp-slider` 实时更新；`fontPicker` 用真实下拉菜单切换到「现代无衬线」，标题切换为 `font-sans`；对齐 `sp-action-group` 切换 `--a`；`stylePicker` 切换海报 `data-style`（arch → ripple）；颜色浮层里 `sp-swatch` 点击、`sp-color-area` 点击、`sp-color-slider` 点击、HEX 输入四种来源都更新了选中文字颜色与检查器 HEX 值，Esc 关闭浮层。
- 撤销 / 重做：编辑按钮文字后 550ms 保存历史，Undo 恢复旧值、Redo 回到新值，按钮 disabled 状态正确；添加「用户评价」区块后 Undo 会移除区块并重新启用「添加区块」，Redo 可恢复；区块插入后图层列表与画布顺序一致（features → testimonial → footer）。
- 发布对话框：打开时焦点在确认按钮；`sp-dialog` 有深色 / 浅色表面、标题、环境选择器默认「生产环境 · kiln.studio」、通知复选框与取消 / 发布按钮；确认后关闭并弹出 positive `sp-toast`「已发布到生产环境，并已通知订阅者」；取消、遮罩点击与 Esc 均可关闭。
- 预览模式：隐藏左右面板、分隔条与选中描边，画布居中放宽到 760px，按钮文案变为「退出预览」；手机端同时隐藏停靠栏。
- 移动端 390×844：顶栏 4 个可见项（品牌、主题、预览、发布）无溢出；画布内品牌页在 366px 画板里单栏堆叠（标题 37.2px、两行，视觉块 322×214px），`document.documentElement.scrollWidth === 390`；点击标题弹出「设计」半高面板，面板贴住停靠栏无缝隙；点开取色浮层在视口内（x=10, y=464, 370×322）；「图层」面板显示搜索与图层树，点「添加区块」自动切回设计面板并显示新块；移动端预览模式隐藏 dock、左右面板。
- 分隔条：左分隔条指针拖动 264 → 301，`aria-valuenow=301` 且 `localStorage["atlas-split:spectrum"]` 写入 `{"left":301}`；右分隔条聚焦后 ArrowLeft 将右栏从 296 增到 312（`data-side="right"`，向左为增大）并持久化；双击左分隔条恢复默认 264 并删除其存储键；刷新后右栏保持 312；移动端断开时清除行内尺寸且分隔条 `display:none`。
- 主题：点击切换后 `html[data-theme]`、`sp-theme[color]` 与 `localStorage["atlas-theme:spectrum"]` 同步，刷新后保持；浅色与深色首屏均已截图。
- 宽度遍历 1440 / 1280 / 1024 / 960 / 768 / 390：`scrollWidth === clientWidth`（均无横向溢出）；1024 与 768 的顶栏与画板布局已目视检查；390 画板内的装饰性 `.art-arch` 虽超出 artboard 但被 `overflow:hidden` 裁剪，页面本身不溢出。
- 素材页品牌色板点按后确认 `sp-swatch-group` change 事件触发复制（剪贴板读到 `#B5502E`）并弹出 info Toast「已复制色值 #B5502E」。
- 图鉴首页 `index.html`：内嵌 JSON 可解析，共 39 条 style 数据，每条均含 `prompt / tokens / refs`；39 张卡片在无头 Chromium 渲染无 console error；spectrum 卡片缩略图（`cases/spectrum/preview.png`，1440×900）加载完成，Prompt 弹窗打开后包含 `Suggested palette`、`Reference stack` 与案例路径链接。
- Prompt 链接检查（curl，2026-12-28）：`https://github.com/adobe/spectrum-web-components`、`https://spectrum.adobe.com/`、`https://fontsource.org/fonts/source-sans-3`、`https://fontsource.org/fonts/source-serif-4`、`https://bun.sh/` 均返回 200。
- Prompt 独立验证：见下方「Prompt 验证」小节。

## Prompt 验证

- 将 `index.html` 里的 spectrum Prompt 单独交给一个全新子 agent，限定只能在空目录 `/tmp/opencode/prompt-test-spectrum` 内工作；它用 Spectrum Web Components 1.12.6 + Bun 打包 + 原生 CSS/JS 构建了独立页面（产物：`index.html`、`styles.css`、`app.js`、`vendor/`），并截图 `/tmp/opencode/prompt-test-spectrum/screenshot.png`（另有浅色与 390px 移动端截图）。
- 对照 `cases/spectrum/preview.png`：整体机制与结构一致 —— 深色分层中性工具壳、顶栏（产品标记 / 项目 chip / 保存状态 / 撤销重做 / 设备组 / 主题切换 / 预览 / 发布）、左侧 Layers / Assets、点阵画布与暖秋编辑体品牌落地页、右侧 Content / Typography / Color / Image / Corner radius 检查器、蓝色选中描边、真实 Spectrum 取色浮层与发布对话框。它的虚构产品与文案不同（Pressroom / Sable & Stem，英文界面，额外加了静态导航与搜索栏，海报构图与间距密度略有差异，发布对话框用了 `sp-dialog-wrapper`），属于可接受的内容与间距漂移；布局、配色克制关系、胶囊按钮与取色交互机制均保留，没有出现把蓝色扩散到整页或缺失取色组件的问题。
- 隔离性从子 agent 的 OpenCode 会话记录（`ses_d4718cdd6ffefqtUrpGKKHnBfP`，208 个 tool part）核验：`read` / `edit` / `write` 的路径全部位于 `/tmp/opencode/prompt-test-spectrum` 内，没有 `grep` / `glob` / `webfetch` 调用，shell 命令不含 `/home/nite`、`ui-style-atlas` 或 `/home/nite/dev` 等仓库路径，也未访问测试目录以外的本地位置；只从 npm registry 下载了开源包。验证通过，无需收紧 Prompt。

## 截图清单

- `preview.png` / `preview-dark.png` — 1440×900，深色，默认选中标题文本。
- `preview-light.png` — 1440×900，浅色同屏。
- `preview-390.png` — 390×844，深色移动端首屏。
- `refs/ref-swc-home.png`、`refs/ref-swc-button.png`、`refs/ref-swc-action-button.png`、`refs/ref-swc-color-area.png`、`refs/ref-swc-swatch.png` — SWC 官方文档站。
- `refs/ref-spectrum-home.png`、`refs/ref-s2-colors.png`、`refs/ref-s2-colors-dark.png`、`refs/ref-s2-grays.png`、`refs/ref-s2-button.png`、`refs/ref-s2-color-area.png`、`refs/ref-s2-action-button.png` — Spectrum 2 官网 / 文档。
- `refs/state-color-picker.png` — 深色桌面，标题取色浮层打开。
- `refs/state-color-picker-light.png` — 浅色桌面，行动按钮填充色取色浮层打开。
- `refs/state-device-mobile.png` — 深色桌面，设备切到手机画板。
- `refs/state-publish.png` — 深色桌面，发布对话框。
- `refs/state-preview.png` — 深色桌面，预览模式。
- `refs/state-added-block.png` — 深色桌面，添加「用户评价」后的画布底部与图层。
- `refs/state-mobile-inspector.png` — 深色 390px，设计面板弹起。
- `refs/state-mobile-layers.png` — 深色 390px，图层面板弹起。
