# 维护说明

> 面向本仓库维护者与后续 agent。用户文档见 `README.md` / `README.zh.md`。

## 定位

纯客户端换肤插件：只通过宿主暴露的主题、槽位、本地化服务与一份自注入样式表工作。不写 profile、不改宿主设置、不注册主题 id、不碰会话与网络。

## 机制

1. **Token 层**：`ctx.theme.overrideTokens(ID, tokens)` 把 156 个 `--dsw-*`、10 个 `--shiki-*` 与 17 个自有 `--el-*` 交给宿主；宿主 `ThemePresenter` 以内联自定义属性写到 `<body>`，所以颜色不需要我们覆盖宿主选择器。
2. **静态样式表**：自建 `<style data-plugin="dsh-theme-elwire" data-plugin-css="…/elwire.css">`，全部规则挂在 `html[data-dsh-elwire]` 下。
3. **Hover 镜像表**：扫描 `document.styleSheets` / `adoptedStyleSheets` 中所有含 `:hover` 的规则，镜像成 `text-shadow: var(--el-glow-max)` 加图标 `drop-shadow`，上限 400 条；`head` 的 `MutationObserver` + rAF 去抖重建。
4. **作用域开关**：`html[data-dsh-elwire]` 开主题，`html[data-dsh-elwire-flood]` 开全局强辉光；关闭即摘属性并 dispose token 层。

## 文件地图

| 文件 | 职责 |
| --- | --- |
| `client.js` | 全部实现：两套调色板、`buildTokens()`、静态样式表、hover 镜像、设置行与 `Switch`、本地状态 |
| `index.js` | Host 半侧空实现（`export function apply() {}`） |
| `locale/*.json` | 插件页元数据；`meta.detail` 指向对应语言的 README |
| `docs/PALETTE.md` | 配色事实源（已定稿） |
| `docs/DEPENDENCIES.md` | 宿主依赖面清单，升级时对照 |
| `docs/DETAIL.md` | 本文件 |
| `scripts/bundle.mjs` | `npm pack` 到 `bundles/` |
| `tests/check.mjs` | 无浏览器的契约断言 |

## 不变量

- 固定深色：两套调色板的 `light` 与 `dark` 同值；必要时补 `body[data-ds-dark-theme]`。
- 字体不动：不声明 `font-family`，不写 `--dsh-font-*`（`npm run check` 断言）。
- 布局不动：只改颜色、辉光、圆角与一条 fixed 扫描线图层。
- 所有样式必须 scoped 在 `html[data-dsh-elwire]` 下（断言）。
- `!important` 只允许出现在 flood 规则里。
- 状态只写 `localStorage` 的三个键。

## 与宿主的耦合

清单见 `docs/DEPENDENCIES.md`。宿主大版本升级后逐项对照，重点看 `--dsw-*` 是否改名、四个类名子串是否还在、三个 data 属性是否保留。

## 验证

1. `npm run check`：token 形状与必需项、两套配色键集一致、对比度、样式表作用域、装饰锚点、hover 镜像的过滤与上限。
2. 目视（无法自动化）：品牌图标强辉光、侧栏静息与悬停、会话标题、会话 View Tab（静息弱／选中强）。
3. 打开「全局强辉光」，确认侧栏与插件面板也被覆盖。
4. 切换两套配色，确认辉光、扫描线、语法色与焦点环一起变化。

## 打包与安装

- `npm run bundle` → `bundles/dsh-theme-elwire-<version>.tgz`，内容由 `package.json` 的 `files` 白名单决定。
- 开发时用目录安装（profile 里是 junction），改完刷新页面即可。
- 分发用 tgz，或发布 npm 后由插件市场安装。

## 回滚

- 设置行关总开关：摘属性 + dispose 层，立即恢复。
- 插件页禁用或移除：entry 卸载，样式表与 token 层一并清理。
- 极端情况下删除 `localStorage` 的三个键即回到默认。

## 决策记录

| 决策 | 原因 |
| --- | --- |
| 不注册主题、不写 `ui-theme.preference` | 第三方主题 id 不落盘；写进配置会让启动期的 `buildSnapshot` 抛错 |
| hover 用 CSSOM 镜像而非固定选择器 | 宿主类名带构建哈希，固定选择器会随版本失效 |
| flood 用 `!important` | 语义就是全覆盖；否则祖先、元素级重置或别的插件都可能留下暗区 |
| `--el-*` 也走 token 层 | 切配色时辉光、扫描线、语法色与焦点环一起变 |
| 强制 `body[data-ds-dark-theme]` | 宿主部分组件按明暗分支取元素级常量，浅色分支会在暖黑底上露出亮卡片 |

## 已知边界

- 只覆盖 CSS 能表达的 `:hover`；JS 驱动的悬停状态不改。
- SVG 图标只有既有几处 `drop-shadow`，未做全站图标辉光。
- 宿主若以 `background-clip: text` 之类方式绘制文字，`text-shadow` 的表现可能与普通文本不同。
