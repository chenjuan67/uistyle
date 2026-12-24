# Chakra UI 案例 — notes

案例：虚构的通用记录管理工具 **Tallymark 记录台**（客户 / 工单 / 资产 / 合同记录）。桌面 1440×900 为主，390px 有独立移动布局。页面内不出现任何 Chakra 品牌名、logo 或官方文案，只有真实使用其组件库。

## 参考来源（2026-12-24 检查）

截图均为 headless Chromium 1440×900。

- **https://www.chakra-ui.com/**（裸域 `chakra-ui.com` 同站点，均 200）— `refs/ref-chakra-home.png`（浅色）与 `refs/ref-chakra-home-dark.png`（`prefers-color-scheme: dark` 下整页变深）。观察到：顶部 40px 渐变公告条 + 64px 白色导航，`chakra` 字标与 teal 图形标记；深色下画布变为近黑、标题 `#FAFAFA`、teal 文字变亮（对比浅色 `#0C5D56` / 深色 `#5EEAD4` 一类语义色）。主按钮是 teal 实心（站内对应 `teal.600`），代码块的圆角、控件圆角为 6px 级；组件示例卡片使用 1px 浅灰边框、`12px` 圆角、极轻阴影。站点 CSS（`/_next/static/immutable/chunks/25xjou3whct.css`）显示站点自身 chrome 使用 Wix Madefor Text / Figtree 等字体，而 **Chakra 库的默认 theme token 字体是 Inter 栈**（`@chakra-ui/react` 的 `fonts.body` = `Inter, -apple-system, …`），本案例采用库默认值并离线 vendor Inter。深色由 `html.dark` 类 + `prefers-color-scheme` 驱动。
- **https://www.chakra-ui.com/docs/components/table** — HTTP 200，`refs/ref-chakra-table.png`。观察到：左侧组件目录（分组标签 + 当前项 teal 浅底圆角高亮）、中间文档正文（H1 约 30px、灰色说明、Source/Storybook/Recipe 链接）、右侧 "On this page" 锚点列表；示例卡片内为 1px 发丝边框的表格，表头无底色、行间 1px 分割线、行高约 50px、数字右对齐。复用了：分组侧栏 + teal 浅底激活态、白面板 + 发丝边框、表格式数据密度、右对齐操作列思路。
- **https://www.chakra-ui.com/docs/components/drawer** — HTTP 200，`refs/ref-chakra-drawer.png`。观察到：抽屉 API 为 `Drawer.Root / Backdrop / Positioner / Content`，示例卡内是描边按钮 "Open Drawer"；文档侧栏 "Overlays" 分组含 Dialog / Drawer / Menu / Popover 等，当前项 teal 高亮。复用了：`Drawer` 组合写法（右侧 `size="md"`，移动 `size="full"`）与描边次按钮。
- **https://www.chakra-ui.com/docs/components/field** — HTTP 200，`refs/ref-chakra-field.png`。观察到：表单一列式排布，"Email" 标签 13px + 36px 高输入框（1px 边框、6px 圆角），helper/error 文案为小号灰字；侧栏 "Forms" 分组含 Field / Input / Native Select / Select / Switch 等。复用了：`Field.Root / Label / HelperText / ErrorText` 结构、输入控件高度与圆角、表单项纵向间距。
- **https://www.chakra-ui.com/docs/components/dialog**、**/switch**、**/native-select**、**/select**、**/pagination**、**/docs/styling/overview** — 均 HTTP 200，仅用于确认组件 API 与可达性，未截图。
- **不可达**：`https://www.chakra-ui.com/docs/concepts/overview` → 404；`https://www.chakra-ui.com/docs/components/segment-group` → 404（实际页面叫 Segmented Control，本次未截图）。两者都没有作为设计依据。
- 组件 API 核对：从已安装的 `@chakra-ui/react@3.38.0` 类型/源码读取（`Drawer.*`、`Dialog.*`、`Field.*`、`NativeSelect.*`、`Switch.*`、`Pagination.*`、`SegmentGroup.*`、`Table.*`、`Avatar.*`、`Checkbox.*`、`Toast.*`、`createSystem`、`createToaster`）。

### 从库默认主题实际读到的 token（设计依据）

`@chakra-ui/react` 3.38.0 `defaultSystem`（`defaultConfig`）实测：

- teal：`50 #f0fdfa / 100 #ccfbf1 / 200 #99f6e4 / 300 #5eead4 / 400 #2dd4bf / 500 #14b8a6 / 600 #0d9488 / 700 #0c5d56 / 800 #114240 / 900 #032726 / 950 #021716`
- gray（zinc）：`50 #fafafa / 100 #f4f4f5 / 200 #e4e4e7 / 300 #d4d4d8 / 400 #a1a1aa / 500 #71717a / 600 #52525b / 700 #3f3f46 / 800 #27272a / 900 #18181b / 950 #111111`
- 语义色：`bg.subtle` = gray.50 / gray.950；`bg.panel` = white / gray.950；`bg.muted` = gray.100 / gray.900；`fg.muted` = gray.600 / gray.400；`border` = gray.200 / gray.800；teal 的 `subtle` = teal.100 / teal.900、`fg` = teal.700 / teal.300。
- 圆角：`xs 2px / sm 4px / md 6px / lg 8px / xl 12px / 2xl 16px`；阴影 `xs 0 1px 2px gray.900/10 + 0 0 1px`，`sm 0 2px 4px …`，抽屉/对话框阴影走 `xl`。
- 字体：`body` 与 `heading` 都是 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", …`。
- 深色条件（源码 `preset-base.js`）：`dark: ".dark &, .dark .chakra-theme:not(.light) &"`、`osDark: "@media (prefers-color-scheme: dark)"`。本案例在 `createSystem(defaultConfig, { conditions: { dark: 'html[data-theme="dark"] &', light: 'html[data-theme="light"] &' } })` 中把 `dark/light` 条件改指向 `html[data-theme]`，因此 Chakra 语义 token 跟随 AGENTS.md 的主题契约翻转，无需 `.dark` 类。

## 复用的风格特征

- **teal 只做强调**：主按钮（`teal.600` 实心）、状态徽标（teal/orange/green/gray/purple 的 subtle 组合）、活动导航项（teal.100/teal.700，深色 teal.900/teal.300）、选中页、勾选框、焦点环、头像 fallback。
- **中性 zinc 层级**：浅色画布 `#FAFAFA`、白面板、`#E4E4E7` 1px 发丝边框；卡片 12px 圆角（Chakra `xl` 语义）与极轻 `xs` 阴影；控件圆角按 Chakra 尺寸（sm 按钮 4px、md 控件 6px、对话框 6px、徽标 4px）。
- **排版**：Inter（库默认字体）+ 系统中文字体回退；页面标题 22px/650，分组标签 10.5px 大写小字，表格正文 13px，元信息 11–12.5px，tabular-nums 用于编号与日期。
- **壳层节奏**：56px 顶栏（应用名 + 面包屑 + 全局搜索 + 通知 + 主题切换 + 头像 + 装饰窗口按钮）、232px 分组侧栏（分组 + 计数 + 底部工作区卡片）、28px 底部状态栏、主区 24px 内边距、筛选条 58px、表头 39px、数据行 60px。
- **动效**：抽屉/对话框用 Chakra 默认的 overlay 过渡（fade + slide，`slow/moderate`），不做额外手写动画；主题切换即时换色。
- **深色**：表面/画布/边框/文字角色整体翻转（`#111111` 画布与面板、`#18181B` 表头与悬停、`#27272A` 发丝边框、`#FAFAFA` 正文、`#A1A1AA` 次要文字），teal 徽标变为 teal.950 底 + teal.300 字（实测 `rgb(3,39,38)` / `rgb(94,234,212)`），结构与组件机制完全不变。

## Vendored 库（全部离线，运行时零网络请求）

| 包 | 版本 | 来源 | 本地路径 | License |
|---|---|---|---|---|
| @chakra-ui/react | 3.38.0 | npm registry | 打入 `vendor/atlas-chakra.bundle.js` | MIT（`vendor/licenses/LICENSE-chakra-ui-MIT.txt`） |
| @emotion/react | 11.14.0 | npm registry | 同上（peer 依赖） | MIT（`LICENSE-emotion-react-MIT.txt`） |
| @ark-ui/react | 5.40.0 | npm registry（Chakra v3 传递依赖） | 同上 | MIT（`LICENSE-ark-ui-MIT.txt`） |
| react / react-dom | 18.3.1 | npm registry | 同上 | MIT（`LICENSE-react-MIT.txt` / `LICENSE-react-dom-MIT.txt`） |
| htm | 3.1.1 | npm registry | 同上，`window.AtlasChakra.htm` | Apache-2.0（`LICENSE-htm-Apache-2.0.txt`） |
| lucide-static | 0.545.0 | npm registry | `vendor/lucide/icons/*.svg`（38 个，用于 `<symbol>` sprite） | ISC（`LICENSE-lucide-ISC.txt`） |
| @fontsource-variable/inter | 5.2.8 | npm registry | `vendor/inter/inter-latin-wght-normal.woff2`（48,256 B，latin 变量字重 100–900） | OFL-1.1（`LICENSE-inter-OFL.txt`） |

- `@zag-js/*`（Ark UI 的无头逻辑，随 `@ark-ui/react` 传递安装）一并打进 bundle，未单独列许可证文件。
- 图标 `<use href="#i-*">` 指向同文档内联 sprite：`file://` 下外部 SVG `<use>` 会被 CORS 拦截，`<img>` 又无法继承 `currentColor`，因此把 lucide 的 `<symbol>` 内联进 `index.html`，源 SVG 仍留在 `vendor/lucide/icons/` 以便核对。

### esbuild 打包（React + Chakra → 单个 IIFE）

`/tmp/chakra-build/entry.js`：

```js
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import * as Chakra from '@chakra-ui/react';
import htm from 'htm';
window.AtlasChakra = { React, ReactDOM, createRoot, hydrateRoot, Chakra, htm };
```

命令（esbuild 0.25.11）：

```bash
npx --yes esbuild@0.25.11 entry.js --bundle --minify --format=iife --target=es2020 \
  --define:process.env.NODE_ENV='"production"' --legal-comments=inline \
  --outfile=cases/chakra/vendor/atlas-chakra.bundle.js
```

产物 1.4 MB，全部为 IIFE 全局变量，无裸 ESM、无 import map，`file://` 直接可运行。页面脚本从 `window.AtlasChakra` 取 React / Chakra / htm，用 htm 写无构建的 JSX 风格模板，再通过 `createSystem(defaultConfig, …)` + `<ChakraProvider value={system}>` 驱动 Chakra 主题与组件样式（Emotion 在运行时注入 `<style>`，不产生网络请求）。

## 主题契约

- `<html data-theme="light|dark">` 为唯一事实来源；`<head>` 内联脚本在首屏前读取 `localStorage["atlas-theme:chakra"]`，否则 `matchMedia('(prefers-color-scheme: dark)')`。
- 顶栏有一个可见按钮 `[data-theme-toggle]`，`aria-label` 为「切换到深色主题 / 切换到浅色主题」，点击翻转 `data-theme` 并写回 `atlas-theme:chakra`。
- 应用自有配色写在两个块里：`:root`（浅色）与 `html[data-theme="dark"]`（深色）声明同一组 `--app-*` 变量（画布、表面、墨色、次要文字、发丝线、teal 强调、选区、状态栏等）；组件规则只用变量，无硬编码 hex（除两套 token 块与 favicon data URI）。
- Chakra 的语义 token 通过上面改写的 `dark` 条件随 `html[data-theme]` 翻转；实测（CDP）：浅色 `body rgb(250,250,250)` / 面板 `rgb(255,255,255)`；深色 `body rgb(17,17,17)` / 面板 `rgb(17,17,17)` / 表头 `rgb(24,24,27)` / 边框 `rgb(39,39,42)`，teal 徽标底色 `rgb(3,39,38)`、文字 `rgb(94,234,212)`。
- 切换与持久化实测：`prefers-color-scheme: dark` → `data-theme=dark`；点击 toggle → `light` 且 `localStorage` 写入 `light`，reload 后仍为 `light`；再点 → `dark`，reload 后 `body` 仍为 `rgb(17,17,17)`。

## 页面结构

- **顶栏 56px**：品牌标记（自绘 tally 笔画，非任何参考品牌）+ `Tallymark` + 「记录台」徽标；面包屑 `工作区 / <当前视图>`；全局搜索框；通知按钮（带圆点，点击弹 toast）；主题切换；头像 + 姓名；装饰性窗口按钮 `– □ ×`（`aria-hidden`）。
- **侧栏 232px**：「记录」分组（全部记录 / 客户 / 工单 / 资产 / 合同，带实时计数）、「视图」分组（重要标记 / 我负责的 / 已归档）、底部工作区卡片（本地数据、版本）。激活项为 teal 浅底。
- **主区**：页面标题 + 条数摘要 + 导出 / 新建记录；筛选条 = 搜索 Input + 状态下拉 + 分类下拉 + 排序分段（最近更新 / 名称 / 状态）+ 重置；批量操作条（已选择 N 项 / 删除所选 / 取消选择）；卡片内数据表（选择列、名称 + 编号、状态 Badge、分类图标、负责人头像、更新日期、编辑/删除操作）+ 分页（`Pagination.Root`，8 条/页）；空状态。
- **抽屉（右侧，桌面 512px）**：新建/编辑记录表单 = 名称 Input（必填校验）、状态/分类 NativeSelect、负责人 NativeSelect、备注 Textarea、标记为重要 Switch（Field 帮助文案）；底部 删除 / 取消 / 保存。移动端 `size="full"` 全屏。
- **对话框**：删除单条/所选记录确认（`Dialog.Root role="alertdialog"`），确认后更新表格并弹 Chakra `Toaster` 提示。
- **底部状态栏 28px**：共 N 条 / 已选择 N 条 / 当前视图 N 条；右侧 本地数据 · 自动保存 · v1.4.0。
- **移动端（≤767px）**：顶栏 = 菜单按钮 + 品牌 + 通知 + 主题切换 + 头像；侧栏变成 320px 左侧 `Drawer`；表格变成单列记录卡片（勾选、名称、状态、编号、分类、负责人、日期、编辑/删除）；筛选条换行（搜索整行、两个下拉各半宽、分段 + 重置）；分页只保留前后翻页 + 「第 x / y 页」；表单抽屉全屏。
- **交互**：搜索与筛选（顶部搜索与筛选条共用关键词状态）、分类导航、状态筛选、分段排序、重置、单选/全选/批量选择、分页、打开编辑抽屉并保存回写（更新日期改为 2026-12-24）、新建（必填校验、自动编号、置顶并重置筛选）、删除确认、批量删除、导出/通知/账号 toast。

## 真实验收（headless Chromium 159，CDP 端口 9350，独立 profile）

- **无横向溢出**：1440 / 1280 / 1024 / 768 / 390 / 360 六档均 `scrollWidth === clientWidth`（1440、1280、1024、768、390、360）；每档控制台 0 error / 0 warning。
- **首屏布局（1440×900）**：topbar 56px、sidenav 232px、main 1208×844（padding 18/24/48）、filterbar 58px、table card 1160×569、表头 39px、数据行 60px、状态栏 28px；标题 22px；主按钮 `rgb(13,148,136)`、4px 圆角；卡片 12px 圆角；徽标 12px 字号。
- **数据与筛选**：初始 24 条 / 8 行/页 / 3 页；搜索「海港」→ 2 行（第 1–2 条，共 2 条）；搜索 `REC-1057` → 1 行；状态「待审核」→ 6 行；侧栏「工单」→ 标题「工单记录」、6 行；排序「名称」→ 首行「北岸仓库 · 叉车保养 #12」；重置 → 24 条。
- **选择与分页**：勾选 2 行 → 批量条「已选择 2 项」、状态栏「已选择 2 条」、2 行带 `data-selected=true`；翻到第 2 页 → 「第 9–16 条，共 24 条」、首行「银线物流 · 车载终端更换」。
- **编辑/新建/删除**：行点击 → 抽屉「编辑记录」，宽 512px，关闭按钮可见，3 个 select；保存 → toast「记录已保存 REC-1056 已更新 · 更新日期 2026-12-24」；新建空名称 → 错误「请输入记录名称」；创建「测试新增记录 · 验收」→ 编号 `REC-1065`、总数 25、首行置顶、日期 2026-12-24；行内删除 → 对话框标题「删除记录」+ 说明文案，确认后总数回到 24，toast「记录已删除 REC-1065」。
- **移动端（390×844）**：8 张记录卡片、0 个表格行、顶栏菜单按钮存在、全局搜索隐藏、主题切换可见（36×36 @ x=298,y=10）；菜单 → 左侧抽屉 320px、8 个导航项；点「工单」→ 抽屉关闭、标题「工单记录」、6 张卡片；新建 → 抽屉 390×844 全屏；无横向溢出。
- **主题**：`prefers-color-scheme: dark` 下 `data-theme=dark`；toggle 后写 `localStorage` 并在 reload 后保持；浅/深两套截图 `preview-light.png` / `preview-dark.png` 与 `refs/state-dark.png`。
- **离线**：`performance.getEntriesByType('resource')` 为空，运行时 0 个网络请求；`document.fonts` 显示 `Inter` 已加载（本地 woff2）；页面可见文本不含 "chakra"。
- **共享校验**：`node /tmp/atlas-tools/verify.mjs chakra` → `ok chakra`（溢出的 6 个宽度、主题契约、reload 持久化、四个必需截图文件）。

## 截图清单

- `preview.png` — 1440×900 浅色首屏（主主题，atlas 卡片缩略图）
- `preview-light.png` / `refs/state-light.png` — 1440×900 浅色
- `preview-dark.png` / `refs/state-dark.png` — 1440×900 深色（`prefers-color-scheme: dark`）
- `preview-390.png` / `refs/state-mobile.png` — 390×844 浅色移动首屏
- `refs/state-filter.png` — 状态「进行中」筛选 + 勾选 2 行（批量条）
- `refs/state-drawer.png` — 右侧编辑抽屉
- `refs/state-dialog.png` — 删除确认对话框
- `refs/state-mobile-nav.png` — 移动端左侧导航抽屉（320px）
- `refs/state-mobile-form.png` — 移动端全屏新建表单
- `refs/ref-chakra-home.png`、`refs/ref-chakra-home-dark.png`、`refs/ref-chakra-table.png`、`refs/ref-chakra-drawer.png`、`refs/ref-chakra-field.png` — 官方站点参考（2026-12-24）

## 可调分栏（2026-12-25）

桌面分栏可调：Sidenav 宽度（`--sidenav-w`，180px–35%，主区保留 ≥520px）；≤767px 移动抽屉导航时分隔条不渲染。持久化键 `atlas-split:chakra`。
