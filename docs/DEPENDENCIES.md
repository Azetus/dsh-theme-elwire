# 依赖面

> 实现引用的宿主标识符清单，供升级时逐项对照。不含本主题自有命名（`--el-*`、`data-dsh-elwire*`、`dsh-theme-elwire:*`）。

## 主题服务

| 成员 | 用法 |
| --- | --- |
| `ctx.theme.overrideTokens` | `overrideTokens(source, Record<token, { light, dark }>)`，返回 disposer |
| `ctx.theme.getTheme` | 读 `active.colorScheme` |
| `ctx.on('theme/change')` | 宿主主题变化通知 |

## 槽位与本地化

| 成员 | 用法 |
| --- | --- |
| `ctx.slots.inject` | `inject('settings.section', () => disposer)` |
| `ctx.slots.register` | `register({ name: 'settings.section', id: 'elwire', order: 1000, label: () => text }, Component)` |
| `ctx.locale.register` | `register(ns, locale, dict)`，locale 取 `zh-CN`、`zh`、`en-US`、`en` |
| `ctx.locale.getLocale` | 读 `active` |
| `ctx.locale.subscribe` / `ctx.locale.getSnapshot` | 行组件随 `revision` 重渲染 |

## 客户端装载

| 成员 | 用法 |
| --- | --- |
| `window.__ModuleLoader__.load` | `{ id: 'dsh-theme-elwire', factory(require) }` |
| `require('react')` | `createElement`、`useSyncExternalStore` |
| 导出 `inject` | `['theme']` |
| `package.json` 的 `dsh.client.inject` | `["@deepseek-ai/dsh-client-ui-theme"]` |

## 文档属性

| 属性 | 方向 | 用途 |
| --- | --- | --- |
| `body[data-ds-dark-theme]` | 读 | 判断宿主当前是否在深色分支 |
| `body[data-ds-dark-theme]` | 写 | 宿主为浅色时补上；关闭时按宿主实际状态撤回 |
| `[data-windows-titlebar]` | 读 | 标题栏下沿描边 |
| `[data-conversation-tabs]` | 读 | 会话 View Tab 条 |
| `html[data-dsh-elwire]` | 写 | 主题作用域 |
| `html[data-dsh-elwire-flood]` | 写 | 全局强辉光作用域 |
| `html[data-dsh-elwire-scanlines]` | 写 | 扫描线状态：`off` / `low` / `mid` / `high` |
| `html[data-dsh-elwire-scanline-motion]` | 写 | 扫描线漂移动效开关 |

## 选择器锚点

| 类型 | 值 |
| --- | --- |
| 类名子串 | `_brandMark`、`_railMark`、`_sidebarCol`、`_crumbCurrent` |
| 角色 | `[role="tab"]`、`[role="tab"][aria-selected="true"]`、`[role="treeitem"]`、`[role="button"]`、`button` |
| 焦点与选区 | `:focus-visible`、`::selection` |
| 自带样式标记 | `style[data-plugin="dsh-theme-elwire"]`、`style[data-plugin-css="dsh-theme-elwire/elwire.css"]`、`style[data-plugin-css="dsh-theme-elwire/hover.css"]` |

## CSSOM

| 成员 | 用法 |
| --- | --- |
| `document.styleSheets` / `document.adoptedStyleSheets` | 遍历 `cssRules` |
| `CSSStyleRule.selectorText` | 收集含 `:hover` 的规则 |
| `CSSGroupingRule.conditionText` | 保留 `@media`／`@supports` 外层条件 |
| `MutationObserver(document.head)` | `childList` + `subtree`，样式表新增时重建镜像表 |

## 本地存储

| 键 | 取值 |
| --- | --- |
| `dsh-theme-elwire:enabled` | `'1'` / `'0'` |
| `dsh-theme-elwire:palette` | `'amber'` / `'gold'` |
| `dsh-theme-elwire:flood` | `'1'` / `'0'` |
| `dsh-theme-elwire:scanlines` | `'1'` / `'0'` |
| `dsh-theme-elwire:scanline-level` | `'low'` / `'mid'` / `'high'` |
| `dsh-theme-elwire:scanline-motion` | `'1'` / `'0'` |

## CSS 自定义属性

### `--dsw-*`（156）

```
--dsw-alias-appearance-selected-border
--dsw-alias-appearance-selected-fill
--dsw-alias-bg-base
--dsw-alias-bg-document-preview
--dsw-alias-bg-document-selection
--dsw-alias-bg-layer-1
--dsw-alias-bg-layer-2
--dsw-alias-bg-layer-3
--dsw-alias-bg-mask-1
--dsw-alias-bg-mask-2
--dsw-alias-bg-mask-3
--dsw-alias-bg-mask-drop
--dsw-alias-bg-mask-photo
--dsw-alias-bg-module-platform
--dsw-alias-bg-multi-select
--dsw-alias-bg-overlay
--dsw-alias-bg-presentation-stage
--dsw-alias-bg-skeleton
--dsw-alias-border-inverted
--dsw-alias-border-inverted2
--dsw-alias-border-l1
--dsw-alias-border-l2
--dsw-alias-border-l2-darkmode-thin
--dsw-alias-border-l3
--dsw-alias-border-l4
--dsw-alias-border-selected
--dsw-alias-brand-primary
--dsw-alias-brand-primary-invert
--dsw-alias-brand-primary-new-colorprimary-new-color
--dsw-alias-brand-text
--dsw-alias-button-contrast-fill
--dsw-alias-button-elevated-fill
--dsw-alias-button-floating-fill
--dsw-alias-button-floating-hover
--dsw-alias-button-ghost-active-border
--dsw-alias-button-ghost-active-fill
--dsw-alias-button-ghost-active-hover
--dsw-alias-button-info-fill
--dsw-alias-button-info-hover
--dsw-alias-button-primary-dimmed
--dsw-alias-button-primary-fill
--dsw-alias-button-primary-hover
--dsw-alias-button-tool-bar-fill
--dsw-alias-button-tool-bar-fill-invisible
--dsw-alias-button-tool-bar-hover
--dsw-alias-card-fill
--dsw-alias-card-fill-hover
--dsw-alias-card-tile-fill
--dsw-alias-chart-messages
--dsw-alias-chart-system
--dsw-alias-chart-tools
--dsw-alias-code-diff-added
--dsw-alias-code-diff-deleted
--dsw-alias-file-diff-added-bg
--dsw-alias-file-diff-added-gutter
--dsw-alias-file-diff-added-marker
--dsw-alias-file-diff-deleted-bg
--dsw-alias-file-diff-deleted-gutter
--dsw-alias-file-diff-deleted-marker
--dsw-alias-hovercard-bg
--dsw-alias-hovercard-label-primary
--dsw-alias-hovercard-label-secondary
--dsw-alias-hovercard-label-tertiary
--dsw-alias-hovercard-state-done
--dsw-alias-hovercard-state-error
--dsw-alias-interactive-bg-active
--dsw-alias-interactive-bg-hover
--dsw-alias-interactive-bg-hover-accent
--dsw-alias-interactive-bg-hover-danger
--dsw-alias-interactive-bg-hover-solid
--dsw-alias-json-tree-hover
--dsw-alias-json-tree-icon
--dsw-alias-json-tree-keyword
--dsw-alias-json-tree-number
--dsw-alias-json-tree-property
--dsw-alias-json-tree-punctuation
--dsw-alias-json-tree-string
--dsw-alias-label-caption
--dsw-alias-label-deep-diving
--dsw-alias-label-deep-diving-shimmer
--dsw-alias-label-dimmed
--dsw-alias-label-document-preview
--dsw-alias-label-on-color
--dsw-alias-label-primary
--dsw-alias-label-primary-bluish
--dsw-alias-label-primary-dimmed
--dsw-alias-label-primary-foreground
--dsw-alias-label-primary-inverted
--dsw-alias-label-secondary
--dsw-alias-label-shimmer
--dsw-alias-label-tertiary
--dsw-alias-link
--dsw-alias-markdown-citation
--dsw-alias-markdown-code-block
--dsw-alias-markdown-code-block-banner
--dsw-alias-markdown-code-segment-selected
--dsw-alias-markdown-code-segment-unselected
--dsw-alias-markdown-inline-code
--dsw-alias-markdown-placeholder
--dsw-alias-markdown-tag
--dsw-alias-menu-group-header-fill
--dsw-alias-menu-icon
--dsw-alias-scrollbar-bg-l1
--dsw-alias-scrollbar-bg-l2
--dsw-alias-scrollbar-hover-l1
--dsw-alias-scrollbar-hover-l2
--dsw-alias-settings-card-fill
--dsw-alias-settings-card-stroke
--dsw-alias-state-business-primary
--dsw-alias-state-business-tertiary
--dsw-alias-state-done-primary
--dsw-alias-state-error-primary
--dsw-alias-state-error-secondary
--dsw-alias-state-idle-primary
--dsw-alias-state-success-primary
--dsw-alias-state-success-secondary
--dsw-alias-state-success-tertiary
--dsw-alias-state-warn-label
--dsw-alias-state-warn-primary
--dsw-alias-state-warn-secondary
--dsw-alias-state-warn-tertiary
--dsw-alias-switch-thumb
--dsw-alias-toast-action
--dsw-alias-toast-bg
--dsw-alias-toast-label
--dsw-alias-tooltip-bg
--dsw-alias-tooltip-key-bg
--dsw-alias-tooltip-label
--dsw-alias-trajectory-accent
--dsw-alias-turn-trigger-bg
--dsw-alias-turn-trigger-bg-hover
--dsw-elevation-panel
--dsw-elevation-prominent
--dsw-elevation-soft
--dsw-elevation-stroke-color
--dsw-focus-ring-color
--dsw-menu-surface-fill
--dsw-radius-lg
--dsw-radius-md
--dsw-radius-panel
--dsw-radius-sm
--dsw-radius-xl
--dsw-radius-xs
--dsw-specific-bubble
--dsw-specific-bubble-highlight
--dsw-specific-file-upload-track
--dsw-specific-guide-hero
--dsw-specific-input-major
--dsw-specific-login-input
--dsw-specific-menu
--dsw-specific-selector
--dsw-specific-sidebar-fill
--dsw-specific-sidebar-nav-item-active
--dsw-specific-sidebar-nav-item-active-accent
--dsw-specific-sidebar-right-flash
--dsw-specific-tip
```

### `--shiki-*`（10）

```
--shiki-foreground
--shiki-token-comment
--shiki-token-constant
--shiki-token-function
--shiki-token-keyword
--shiki-token-link
--shiki-token-parameter
--shiki-token-punctuation
--shiki-token-string
--shiki-token-string-expression
```
