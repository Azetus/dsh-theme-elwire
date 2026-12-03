window.__ModuleLoader__.load({
  id: 'dsh-theme-elwire',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /** Package id: names the override layer and the owned <style> element. */
    const ID = 'dsh-theme-elwire'
    /** Locale namespace for the settings row. */
    const NS = 'elwire'
    /** Root attribute that scopes every rule of this skin. */
    const ATTR = 'data-dsh-elwire'
    /** Durable on/off choice; the plugin owns it, the host settings do not. */
    const STORAGE_KEY = 'dsh-theme-elwire:enabled'
    /** Secondary preference: flood every text run with the strong glow. */
    const FLOOD_KEY = 'dsh-theme-elwire:flood'
    /** Root attribute that opts the document into the global glow. */
    const FLOOD_ATTR = 'data-dsh-elwire-flood'
    /** Durable scanline preference; the overlay is opt-in. */
    const SCAN_KEY = 'dsh-theme-elwire:scanlines'
    /** Scanlines are a CRT-style addition, so they stay off for new users. */
    const DEFAULT_SCANLINES = false
    /** Root attribute publishing the scanline state: `off` or a level id. */
    const SCAN_ATTR = 'data-dsh-elwire-scanlines'
    /** Intensity level used while the overlay is on. */
    const SCAN_LEVEL_KEY = 'dsh-theme-elwire:scanline-level'
    /** Durable drift-animation preference; off by default. */
    const SCAN_MOTION_KEY = 'dsh-theme-elwire:scanline-motion'
    /** Root attribute that turns the drift animation on. */
    const SCAN_MOTION_ATTR = 'data-dsh-elwire-scanline-motion'
    /** Accepted scanline intensity levels. */
    const SCAN_LEVELS = ['low', 'mid', 'high']
    /** Level used when nothing is stored. */
    const DEFAULT_SCAN_LEVEL = 'mid'

    /* ────────────────────────────── palette ────────────────────────────── */

    // Two electroluminescent tubes on the same warm-black console. `amber` is
    // the reference palette; `gold` raises the primary colour to the reference's
    // "original colour" ink (#FFE76A) and re-ladders the dim end so text and
    // emphasis never collapse into one value. Both palettes share a shape, so
    // every derivation in buildTokens() works unchanged.
    const PALETTES = {
      amber: {
        bg: '#191513', text: '#FFAF5F', active: '#FFD75F', core: '#FFFFD7',
        muted: '#AF875F', line: '#875F00', unlit: '#5F5F00', error: '#FF5F5F',
        ink: '#FFE76A', bloom: '#FF9900',
      },
      // Gold runs on a different console: a warmer, slightly olive black at
      // #1A160F (the filament-bulb cast), so its line and unlit steps are
      // retuned against that base instead of inheriting amber's.
      gold: {
        bg: '#1A160F', text: '#FFE76A', active: '#FFD75F', core: '#FFFFD7',
        muted: '#C6A96E', line: '#8C6A10', unlit: '#5E5410', error: '#FF5F5F',
        ink: '#FFF7C2', bloom: '#FFB300',
      },
    }
    const PALETTE_IDS = Object.keys(PALETTES)
    /** Palette used when nothing is stored or the stored id is unknown. */
    const DEFAULT_PALETTE = 'amber'
    /** Durable palette choice; the plugin owns it, the host settings do not. */
    const PALETTE_KEY = 'dsh-theme-elwire:palette'
    /** One palette by id, falling back to the default. */
    const paletteOf = (id) => PALETTES[id] ?? PALETTES[DEFAULT_PALETTE]

    const parseHex = (value) => {
      const n = parseInt(value.slice(1), 16)
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    }
    const toHex = (rgb) => '#' + rgb
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
    /** Mix two hex colours; t = 0 keeps a, t = 1 gives b. */
    const mix = (a, b, t) => {
      const A = parseHex(a)
      const B = parseHex(b)
      return toHex(A.map((v, i) => v + (B[i] - v) * t))
    }
    const rgba = (hex, alpha) => {
      const [r, g, b] = parseHex(hex)
      return `rgba(${r}, ${g}, ${b}, ${alpha})`
    }

    /**
     * Build the full `--dsw-*` token map for this skin.
     *
     * Every value is a literal colour (or a shadow list), never `var(--el-*)`:
     * the theme service writes these as inline custom properties on <body>, and
     * literals keep each token readable on its own in DevTools. The skin is
     * always dark, so the light and dark members of every pair are identical —
     * switching the host appearance never repaints into a half-themed state.
     * @param {string} [paletteId] - palette id; unknown ids fall back to the default.
     * @returns {Record<string, { light: string, dark: string }>}
     */
    function buildTokens(paletteId = DEFAULT_PALETTE) {
      const P = paletteOf(paletteId)
      const lift = (t) => mix(P.bg, P.text, t)
      const shade = (t) => mix(P.bg, '#000000', t)
      const flat = {
        /* ── surfaces ───────────────────────────────────────────────────── */
        '--dsw-alias-bg-base': P.bg,
        '--dsw-alias-bg-layer-1': lift(0.06),
        '--dsw-alias-bg-layer-2': shade(0.3),
        '--dsw-alias-bg-layer-3': lift(0.1),
        '--dsw-alias-bg-overlay': lift(0.08),
        '--dsw-alias-bg-module-platform': lift(0.04),
        '--dsw-alias-bg-multi-select': lift(0.1),
        '--dsw-alias-bg-skeleton': rgba(P.text, 0.06),
        '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.55)',
        '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.28)',
        '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.62)',
        '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.88)',
        '--dsw-alias-bg-mask-drop': rgba(P.bg, 0.72),
        '--dsw-alias-bg-document-preview': shade(0.3),
        '--dsw-alias-bg-document-selection': rgba(P.active, 0.35),
        '--dsw-alias-bg-presentation-stage': '#0B0A09',
        '--dsw-alias-card-fill': lift(0.06),
        '--dsw-alias-card-fill-hover': lift(0.1),
        '--dsw-alias-card-tile-fill': rgba(P.active, 0.05),
        '--dsw-alias-settings-card-fill': lift(0.06),
        '--dsw-alias-settings-card-stroke': rgba(P.text, 0.3),
        '--dsw-alias-appearance-selected-fill': lift(0.1),
        '--dsw-alias-appearance-selected-border': P.active,

        /* ── text ───────────────────────────────────────────────────────── */
        '--dsw-alias-label-primary': P.text,
        '--dsw-alias-label-primary-dimmed': mix(P.text, P.bg, 0.25),
        '--dsw-alias-label-secondary': P.muted,
        '--dsw-alias-label-tertiary': mix(P.muted, P.bg, 0.35),
        '--dsw-alias-label-caption': mix(P.muted, P.bg, 0.45),
        '--dsw-alias-label-dimmed': mix(P.muted, P.bg, 0.55),
        '--dsw-alias-label-on-color': P.bg,
        '--dsw-alias-label-primary-inverted': P.bg,
        '--dsw-alias-label-primary-foreground': P.bg,
        '--dsw-alias-label-primary-bluish': P.active,
        '--dsw-alias-label-shimmer': rgba(P.core, 0.25),
        '--dsw-alias-label-document-preview': P.muted,
        '--dsw-alias-label-deep-diving': P.active,
        '--dsw-alias-label-deep-diving-shimmer': rgba(P.core, 0.4),

        /* ── borders ────────────────────────────────────────────────────── */
        '--dsw-alias-border-l1': rgba(P.text, 0.14),
        '--dsw-alias-border-l2': rgba(P.text, 0.22),
        '--dsw-alias-border-l2-darkmode-thin': rgba(P.text, 0.14),
        '--dsw-alias-border-l3': rgba(P.text, 0.3),
        '--dsw-alias-border-l4': rgba(P.text, 0.42),
        '--dsw-alias-border-inverted': rgba(P.core, 0.06),
        '--dsw-alias-border-inverted2': rgba(P.core, 0.1),
        '--dsw-alias-border-selected': P.active,

        /* ── brand, links, icons ────────────────────────────────────────── */
        '--dsw-alias-brand-primary': P.active,
        '--dsw-alias-brand-text': P.active,
        '--dsw-alias-brand-primary-invert': P.bg,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': P.active,
        '--dsw-alias-link': P.active,
        '--dsw-alias-menu-icon': P.muted,

        /* ── buttons ────────────────────────────────────────────────────── */
        '--dsw-alias-button-primary-fill': P.active,
        '--dsw-alias-button-primary-hover': P.ink,
        '--dsw-alias-button-primary-dimmed': rgba(P.active, 0.35),
        '--dsw-alias-button-contrast-fill': P.active,
        '--dsw-alias-button-elevated-fill': lift(0.1),
        '--dsw-alias-button-floating-fill': lift(0.08),
        '--dsw-alias-button-floating-hover': lift(0.1),
        '--dsw-alias-button-ghost-active-fill': lift(0.1),
        '--dsw-alias-button-ghost-active-border': P.line,
        '--dsw-alias-button-ghost-active-hover': lift(0.16),
        '--dsw-alias-button-info-fill': P.bloom,
        '--dsw-alias-button-info-hover': P.text,
        '--dsw-alias-button-tool-bar-fill': rgba(P.text, 0.18),
        '--dsw-alias-button-tool-bar-fill-invisible': rgba(P.text, 0.08),
        '--dsw-alias-button-tool-bar-hover': rgba(P.text, 0.26),

        /* ── interaction ────────────────────────────────────────────────── */
        '--dsw-alias-interactive-bg-hover': rgba(P.text, 0.08),
        '--dsw-alias-interactive-bg-hover-solid': lift(0.06),
        '--dsw-alias-interactive-bg-active': rgba(P.active, 0.16),
        '--dsw-alias-interactive-bg-hover-accent': rgba(P.active, 0.2),
        '--dsw-alias-interactive-bg-hover-danger': rgba(P.error, 0.14),

        /* ── semantic states ────────────────────────────────────────────── */
        // Lit amber means "done / healthy", bloom means "attention", coral means
        // "fault" — the same vocabulary the reference specimen page uses.
        '--dsw-alias-state-error-primary': P.error,
        '--dsw-alias-state-error-secondary': mix(P.error, '#FFFFFF', 0.3),
        '--dsw-alias-state-success-primary': P.active,
        '--dsw-alias-state-success-secondary': P.ink,
        '--dsw-alias-state-success-tertiary': rgba(P.active, 0.18),
        '--dsw-alias-state-warn-primary': P.bloom,
        '--dsw-alias-state-warn-secondary': P.text,
        '--dsw-alias-state-warn-label': P.text,
        '--dsw-alias-state-warn-tertiary': rgba(P.bloom, 0.18),
        '--dsw-alias-state-idle-primary': P.unlit,
        '--dsw-alias-state-done-primary': P.core,
        '--dsw-alias-state-business-primary': P.active,
        '--dsw-alias-state-business-tertiary': rgba(P.active, 0.16),

        /* ── markdown ───────────────────────────────────────────────────── */
        '--dsw-alias-markdown-code-block': shade(0.3),
        '--dsw-alias-markdown-code-block-banner': lift(0.06),
        '--dsw-alias-markdown-inline-code': lift(0.1),
        '--dsw-alias-markdown-code-segment-selected': lift(0.1),
        '--dsw-alias-markdown-code-segment-unselected': lift(0.06),
        '--dsw-alias-markdown-citation': lift(0.1),
        '--dsw-alias-markdown-tag': lift(0.1),
        '--dsw-alias-markdown-placeholder': lift(0.06),
        '--dsw-alias-turn-trigger-bg': rgba(P.text, 0.06),
        '--dsw-alias-turn-trigger-bg-hover': rgba(P.text, 0.1),

        /* ── scrollbars ─────────────────────────────────────────────────── */
        '--dsw-alias-scrollbar-bg-l1': lift(0.1),
        '--dsw-alias-scrollbar-bg-l2': lift(0.16),
        '--dsw-alias-scrollbar-hover-l1': lift(0.28),
        '--dsw-alias-scrollbar-hover-l2': lift(0.34),

        /* ── overlays: menus, tooltips, toasts, hover cards ─────────────── */
        '--dsw-specific-menu': rgba(P.bg, 0.94),
        '--dsw-menu-surface-fill': rgba(P.bg, 0.94),
        '--dsw-alias-menu-group-header-fill': rgba(P.bg, 0.96),
        '--dsw-specific-selector': lift(0.1),
        '--dsw-specific-tip': lift(0.08),
        '--dsw-alias-tooltip-bg': lift(0.1),
        '--dsw-alias-tooltip-label': P.core,
        '--dsw-alias-tooltip-key-bg': lift(0.2),
        '--dsw-alias-toast-bg': lift(0.1),
        '--dsw-alias-toast-label': P.core,
        '--dsw-alias-toast-action': P.active,
        '--dsw-alias-hovercard-bg': lift(0.08),
        '--dsw-alias-hovercard-label-primary': P.core,
        '--dsw-alias-hovercard-label-secondary': P.muted,
        '--dsw-alias-hovercard-label-tertiary': mix(P.muted, P.bg, 0.35),
        '--dsw-alias-hovercard-state-done': P.core,
        '--dsw-alias-hovercard-state-error': P.error,

        /* ── sidebar, composer, misc surfaces ───────────────────────────── */
        '--dsw-specific-sidebar-fill': shade(0.3),
        '--dsw-specific-sidebar-nav-item-active': lift(0.1),
        '--dsw-specific-sidebar-nav-item-active-accent': rgba(P.active, 0.18),
        '--dsw-specific-sidebar-right-flash': P.active,
        '--dsw-specific-input-major': lift(0.06),
        '--dsw-specific-bubble': lift(0.05),
        '--dsw-specific-bubble-highlight': lift(0.1),
        '--dsw-specific-guide-hero': shade(0.3),
        '--dsw-specific-login-input': lift(0.06),
        '--dsw-specific-file-upload-track': rgba(P.text, 0.1),
        '--dsw-alias-switch-thumb': P.active,

        /* ── JSON tree, charts, trajectory ──────────────────────────────── */
        '--dsw-alias-json-tree-hover': rgba(P.active, 0.06),
        '--dsw-alias-json-tree-icon': P.muted,
        '--dsw-alias-json-tree-keyword': P.bloom,
        '--dsw-alias-json-tree-number': P.ink,
        '--dsw-alias-json-tree-property': P.active,
        '--dsw-alias-json-tree-punctuation': P.muted,
        '--dsw-alias-json-tree-string': P.core,
        '--dsw-alias-chart-messages': P.active,
        '--dsw-alias-chart-system': P.muted,
        '--dsw-alias-chart-tools': P.bloom,
        '--dsw-alias-trajectory-accent': P.active,

        /* ── diffs: amber-lit additions, coral-lit deletions ────────────── */
        '--dsw-alias-code-diff-added': rgba(P.ink, 0.12),
        '--dsw-alias-code-diff-deleted': rgba(P.error, 0.14),
        '--dsw-alias-file-diff-added-bg': mix(P.bg, P.ink, 0.1),
        '--dsw-alias-file-diff-added-gutter': mix(P.bg, P.ink, 0.06),
        '--dsw-alias-file-diff-added-marker': P.ink,
        '--dsw-alias-file-diff-deleted-bg': mix(P.bg, P.error, 0.12),
        '--dsw-alias-file-diff-deleted-gutter': mix(P.bg, P.error, 0.07),
        '--dsw-alias-file-diff-deleted-marker': P.error,

        /* ── geometry and elevation ─────────────────────────────────────── */
        // Hard corners read as a panel cut from a console; the elevation scale
        // becomes an amber halo instead of a drop shadow.
        '--dsw-radius-xs': '2px',
        '--dsw-radius-sm': '2px',
        '--dsw-radius-md': '2px',
        '--dsw-radius-lg': '2px',
        '--dsw-radius-xl': '2px',
        '--dsw-radius-panel': '4px',
        '--dsw-elevation-stroke-color': rgba(P.text, 0.22),
        '--dsw-elevation-panel': `0 0 0 1px ${rgba(P.text, 0.12)}, 0 0 16px ${rgba(P.bloom, 0.1)}`,
        '--dsw-elevation-prominent': `0 0 0 1px ${rgba(P.text, 0.18)}, 0 0 24px ${rgba(P.bloom, 0.16)}`,
        '--dsw-elevation-soft': `0 0 12px ${rgba(P.bloom, 0.1)}`,

        /* ── skin variables ─────────────────────────────────────────────── */
        // Written through the same layer as the tokens, so one palette switch
        // retints the glow layers, the scanline tint and the focus ring too.
        // The static sheet repeats the amber values as a fallback for the case
        // where the theme service is unavailable.
        '--el-bg': P.bg,
        '--el-text': P.text,
        '--el-active': P.active,
        '--el-core': P.core,
        '--el-muted': P.muted,
        '--el-line': P.line,
        '--el-unlit': P.unlit,
        '--el-error': P.error,
        '--el-ink': P.ink,
        '--el-bloom': P.bloom,
        '--el-rule': P.line,
        '--el-glow-soft': `0 0 3px ${rgba(P.bloom, 0.22)}`,
        '--el-glow-strong': `0 0 1px ${P.core}, 0 0 3px ${rgba(P.bloom, 0.9)}, 0 0 9px ${rgba(P.bloom, 0.45)}, 0 0 20px ${rgba(P.bloom, 0.22)}`,
        // The reference page's strongest layer, kept separate so the opt-in
        // flood can be tuned without retuning the selective strong glow. The
        // halo scales with the font size (em), calibrated so 14px text keeps
        // exactly the old 3/8/20px falloff while larger type blooms further.
        '--el-glow-flood': `0 0 1px ${P.core}, 0 0 0.21em ${rgba(P.bloom, 0.95)}, 0 0 0.57em ${rgba(P.bloom, 0.65)}, 0 0 1.43em ${rgba(P.bloom, 0.32)}`,
        '--dsw-focus-ring-color': P.active,
      }

      const tokens = {}
      for (const [name, value] of Object.entries(flat)) tokens[name] = { light: value, dark: value }
      return tokens
    }

    /* ───────────────────────────── stylesheet ──────────────────────────── */

    /**
     * Palette declarations as CSS text. A fallback only: the live values arrive
     * through the token layer, which writes them inline on <body>.
     * @param {string} paletteId - palette id.
     * @returns {string} semicolon-separated declarations, no trailing semicolon.
     */
    const paletteCss = (paletteId) => {
      const P = paletteOf(paletteId)
      return [
        `--el-bg: ${P.bg}`,
        `--el-text: ${P.text}`,
        `--el-active: ${P.active}`,
        `--el-core: ${P.core}`,
        `--el-muted: ${P.muted}`,
        `--el-line: ${P.line}`,
        `--el-unlit: ${P.unlit}`,
        `--el-error: ${P.error}`,
        `--el-ink: ${P.ink}`,
        `--el-bloom: ${P.bloom}`,
        `--el-rule: ${P.line}`,
        `--el-glow-soft: 0 0 3px ${rgba(P.bloom, 0.22)}`,
        `--el-glow-strong: 0 0 1px ${P.core}, 0 0 3px ${rgba(P.bloom, 0.9)}, 0 0 9px ${rgba(P.bloom, 0.45)}, 0 0 20px ${rgba(P.bloom, 0.22)}`,
        `--el-glow-flood: 0 0 1px ${P.core}, 0 0 0.21em ${rgba(P.bloom, 0.95)}, 0 0 0.57em ${rgba(P.bloom, 0.65)}, 0 0 1.43em ${rgba(P.bloom, 0.32)}`,
        `--dsw-focus-ring-color: ${P.active}`,
      ].join('; ')
    }

    // Everything here is scoped to the root attribute the plugin owns, so the
    // sheet is inert (and harmless) while the theme is disabled, and the host
    // palette returns untouched.
    const CSS = `
html[data-dsh-elwire] {
  color-scheme: dark !important;
  background-color: var(--el-bg);
  ${paletteCss(DEFAULT_PALETTE)};
}
html[data-dsh-elwire] body {
  background-color: var(--el-bg);
  text-shadow: var(--el-glow-soft);
  caret-color: var(--el-core);
  /* The strongest glow the current settings allow: the selective strong layer
     normally, the flood layer while the global switch is on. Declared on body
     so its var() resolves against the palette written inline there. The two
     rest levels exist because the sidebar and the tab strip carry their own
     resting glow, which would otherwise ignore the flood. */
  --el-glow-max: var(--el-glow-strong);
  --el-glow-rest: var(--el-glow-soft);
  --el-glow-rest-sidebar: 0 0 4px color-mix(in srgb, var(--el-bloom) 32%, transparent);
}
/* Global flood (opt-in, off by default): the reference page's strongest layer
   on every text run, added by the row's second switch. The universal rule is
   deliberate: flood means every glyph, so no ancestor shadow, element-level
   reset or another plugin's stylesheet can leave a subtree un-lit. It is the
   one place this skin uses !important. */
html[data-dsh-elwire][data-dsh-elwire-flood] body,
html[data-dsh-elwire][data-dsh-elwire-flood] body * {
  text-shadow: var(--el-glow-flood) !important;
}
/* Flood is a "everything lit" mode, so the dim text tiers rise one step: a
   caption that stays dark is only a silhouette inside its own halo. The values
   are inline custom properties on <body>, hence !important. */
html[data-dsh-elwire][data-dsh-elwire-flood] body {
  --dsw-alias-label-secondary: var(--el-text) !important;
  --dsw-alias-label-tertiary: var(--el-muted) !important;
  --dsw-alias-label-caption: var(--el-muted) !important;
}
html[data-dsh-elwire][data-dsh-elwire-flood] body {
  --el-glow-max: var(--el-glow-flood);
  --el-glow-rest: var(--el-glow-flood);
  --el-glow-rest-sidebar: var(--el-glow-flood);
}
html[data-dsh-elwire] [data-windows-titlebar] {
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--el-text) 18%, transparent);
}
html[data-dsh-elwire] ::selection {
  background: color-mix(in srgb, var(--el-active) 28%, transparent);
  color: var(--el-core);
  text-shadow: none;
}
html[data-dsh-elwire] :focus-visible {
  outline-color: var(--el-active);
}
html[data-dsh-elwire] pre,
html[data-dsh-elwire] code,
html[data-dsh-elwire] kbd,
html[data-dsh-elwire] samp {
  text-shadow: var(--el-glow-max);
}
html[data-dsh-elwire] h1,
html[data-dsh-elwire] h2,
html[data-dsh-elwire] h3,
html[data-dsh-elwire] h4,
html[data-dsh-elwire] h5,
html[data-dsh-elwire] h6 {
  text-shadow: 0 0 1px var(--el-core), 0 0 4px color-mix(in srgb, var(--el-bloom) 55%, transparent), 0 0 14px color-mix(in srgb, var(--el-bloom) 25%, transparent);
}
html[data-dsh-elwire] hr {
  border: 0;
  border-top: 1px solid var(--el-rule);
}
/* Brand mark (expanded logo row and the collapsed rail). The mark is artwork,
   not text, so it takes a drop-shadow filter instead of a text shadow. */
html[data-dsh-elwire] :is([class*="_brandMark"], [class*="_railMark"]) {
  filter:
    drop-shadow(0 0 1px var(--el-core))
    drop-shadow(0 0 4px color-mix(in srgb, var(--el-bloom) 80%, transparent))
    drop-shadow(0 0 12px color-mix(in srgb, var(--el-bloom) 45%, transparent));
}
/* Sidebar content: a low resting glow that rises to the strong one under the
   pointer, so panel rows, workspace rows and session rows light up in turn. */
html[data-dsh-elwire] [class*="_sidebarCol"] {
  text-shadow: var(--el-glow-rest-sidebar);
}
html[data-dsh-elwire] [class*="_sidebarCol"] :is(button, a, [role="treeitem"], [role="button"], [role="tab"]):hover,
html[data-dsh-elwire] [class*="_sidebarCol"] :is(button, a, [role="treeitem"], [role="button"], [role="tab"]):focus-visible {
  text-shadow: var(--el-glow-max);
}
html[data-dsh-elwire] [class*="_sidebarCol"] :is(button, [role="treeitem"]):hover :is(svg, img) {
  filter: drop-shadow(0 0 5px color-mix(in srgb, var(--el-bloom) 70%, transparent));
}
/* Session header: the current title always carries the strong glow, the View
   tab strip rests soft, and the selected tab is the lit one. */
html[data-dsh-elwire] [class*="_crumbCurrent"] {
  text-shadow: var(--el-glow-max);
}
html[data-dsh-elwire] [data-conversation-tabs] [role="tab"] {
  text-shadow: var(--el-glow-rest);
}
html[data-dsh-elwire] [data-conversation-tabs] [role="tab"]:hover,
html[data-dsh-elwire] [data-conversation-tabs] [role="tab"][aria-selected="true"] {
  text-shadow: var(--el-glow-max);
}
/* Syntax highlighting ships its own palette outside the --dsw-* namespace, so
   the amber ladder is restated here. Specificity beats the host's
   body[data-ds-dark-theme] block; the values in a block's inline style still
   read these variables at paint time. */
html[data-dsh-elwire] body {
  --shiki-foreground: var(--el-text);
  --shiki-token-constant: var(--el-ink);
  --shiki-token-string: var(--el-text);
  --shiki-token-comment: color-mix(in srgb, var(--el-muted) 72%, transparent);
  --shiki-token-keyword: var(--el-active);
  --shiki-token-parameter: var(--el-bloom);
  --shiki-token-function: var(--el-core);
  --shiki-token-string-expression: color-mix(in srgb, var(--el-text) 78%, var(--el-core));
  --shiki-token-punctuation: var(--el-muted);
  --shiki-token-link: var(--el-active);
}
/* One static scanline + vignette pass: decoration only, never interactive. */
html[data-dsh-elwire] body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  background:
    radial-gradient(120% 92% at 50% 42%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.42) 100%),
    repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0, rgba(0, 0, 0, 0.3) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 3px);
  opacity: 0.55;
}
/* Scanline overlay: off, or one of three intensity levels. */
html[data-dsh-elwire][data-dsh-elwire-scanlines="off"] body::after {
  display: none;
}
html[data-dsh-elwire][data-dsh-elwire-scanlines="low"] body::after { opacity: 0.32; }
html[data-dsh-elwire][data-dsh-elwire-scanlines="mid"] body::after { opacity: 0.55; }
html[data-dsh-elwire][data-dsh-elwire-scanlines="high"] body::after { opacity: 0.8; }
/* Motion (opt-in): a soft band sweeps down the viewport. Drifting the scanline
   texture itself cannot read as motion at any speed — neighbouring lines are
   identical, so the eye has no phase to track — while a band gives the sweep a
   visible edge. Transform only, so the compositor carries every frame. */
@keyframes elw-scan-sweep {
  from { transform: translateY(-120%); }
  to { transform: translateY(320%); }
}
html[data-dsh-elwire][data-dsh-elwire-scanline-motion] body::before {
  content: '';
  position: fixed;
  inset: 0 auto auto 0;
  width: 100%;
  height: 35vh;
  z-index: 2147483000;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    color-mix(in srgb, var(--el-bloom) 5%, transparent) 35%,
    color-mix(in srgb, var(--el-bloom) 10%, transparent) 50%,
    color-mix(in srgb, var(--el-bloom) 5%, transparent) 65%,
    transparent 100%
  );
  animation: elw-scan-sweep 7s linear infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  html[data-dsh-elwire][data-dsh-elwire-scanline-motion] body::before {
    display: none;
  }
}
`

    /* ─────────────────────────────── copy ──────────────────────────────── */

    const ZH = {
      title: 'EL 线框主题',
      'page.description': '电致发光复古外观：暖黑底、琥珀或金黄灯丝、外溢辉光。固定深色，只改颜色、辉光与圆角，字体和排版保持原样。',
      'group.theme': '主题',
      enabled: '启用',
      'enabled.description': '关闭后立即恢复原样；所有选择只保存在这台设备上。',
      'palette.label': '配色',
      'palette.description': '两套配色只换灯丝颜色和底色，其余完全一致。',
      'palette.amber': '琥珀橙',
      'palette.gold': '金黄',
      'group.glow': '发光',
      'group.screen': '屏幕痕迹',
      flood: '全局强辉光',
      'flood.description': '全界面文字都用最强的一档辉光。',
      scanlines: '扫描线与暗角',
      'scanlines.description': 'CRT 风格的扫描线与暗角。打开后，界面会从 EL 风格切到 CRT 风格。',
      'scanline.level': '强度',
      'scanline.level.description': '屏幕痕迹的浓淡；关闭后不可调。',
      'scanline.low': '低',
      'scanline.mid': '中',
      'scanline.high': '高',
      'scanline.motion': '光带动效',
      'scanline.motion.description': '一条柔和光带每 7 秒从屏幕上扫过；系统开启「减少动态效果」时会停下。',
    }
    const EN = {
      title: 'EL wire theme',
      'page.description': 'Electroluminescent retro look: warm-black panels, amber or gold filament type, blooming glow. Always dark — colour, glow and corner radii only; the type and layout stay exactly as they are.',
      'group.theme': 'Theme',
      enabled: 'Enable',
      'enabled.description': 'Turning it off restores the original look immediately; your choices stay on this device.',
      'palette.label': 'Palette',
      'palette.description': 'The two palettes differ only in filament colour and base; everything else is shared.',
      'palette.amber': 'Amber',
      'palette.gold': 'Gold',
      'group.glow': 'Glow',
      'group.screen': 'Screen artifacts',
      flood: 'Global strong glow',
      'flood.description': 'Puts every text run on the strongest glow layer.',
      scanlines: 'Scanlines and vignette',
      'scanlines.description': 'CRT-style scanlines and vignette. Turning it on switches the interface from the EL style to the CRT style.',
      'scanline.level': 'Intensity',
      'scanline.level.description': 'How strong the screen artifacts read; unavailable while they are off.',
      'scanline.low': 'Low',
      'scanline.mid': 'Medium',
      'scanline.high': 'High',
      'scanline.motion': 'Band sweep',
      'scanline.motion.description': 'A soft band sweeps down the screen every 7 seconds; it stops when the system asks for reduced motion.',
    }

    const readDict = (locale) => {
      try {
        const active = String(locale?.getLocale?.()?.active ?? 'en')
        return active.toLowerCase().startsWith('zh') ? ZH : EN
      } catch {
        return EN
      }
    }

    /* ──────────────────────────── hover glow ───────────────────────────── */

    /** Upper bound on mirrored hover selectors: a pathological sheet must not
     *  turn the injected stylesheet, or a hover repaint, into a problem. */
    const HOVER_CAP = 400

    /**
     * Split a selector list on top-level commas only, so a comma inside
     * `:is(a, b)` never splits one selector in two.
     * @param {string} text - selector list.
     * @returns {string[]} selectors.
     */
    const splitSelectorList = (text) => {
      const parts = []
      let current = ''
      let depth = 0
      for (const char of text) {
        if (char === '(' || char === '[') depth += 1
        else if (char === ')' || char === ']') depth -= 1
        if (char === ',' && depth === 0) {
          parts.push(current.trim())
          current = ''
        } else {
          current += char
        }
      }
      if (current.trim()) parts.push(current.trim())
      return parts
    }

    /**
     * Whether a complex selector has a subject worth glowing. A subject of `*`,
     * `:root`, `html` or `body` hovers the whole page and would light up every
     * descendant at once, so those are dropped.
     * @param {string} selector - one complex selector.
     * @returns {boolean} true when the glow may be mirrored onto it.
     */
    const usableHoverSubject = (selector) => {
      if (/:root/iu.test(selector)) return false
      const compound = selector.trim().split(/[\s>+~]+/u).filter(Boolean).at(-1) ?? ''
      const subject = compound
        .replace(/::[a-z-]+(?:\([^)]*\))?/giu, '')
        .replace(/:[a-z-]+(?:\([^)]*\))?/giu, '')
        .trim()
      if (subject === '' || subject === '*') return false
      return !/^(?:html|body)$/iu.test(subject)
    }

    /**
     * Reduce the host's raw hover selectors to the ones this skin mirrors.
     * @param {{ selectorText?: string, conditions?: string[] }[]} raw - rules read from the CSSOM.
     * @returns {{ selector: string, conditions: string[] }[]} deduplicated entries.
     */
    const pickHoverSelectors = (raw) => {
      const picked = []
      const seen = new Set()
      for (const { selectorText, conditions = [] } of raw) {
        if (typeof selectorText !== 'string' || !selectorText.includes(':hover')) continue
        for (const part of splitSelectorList(selectorText)) {
          if (!part.includes(':hover') || seen.has(part)) continue
          if (!usableHoverSubject(part)) continue
          seen.add(part)
          picked.push({ selector: part, conditions })
          if (picked.length >= HOVER_CAP) return picked
        }
      }
      return picked
    }

    /**
     * Build the mirrored stylesheet: every hovered subject carries the strong
     * glow, and artwork inside it gets the light ring a text shadow cannot give.
     * @param {{ selector: string, conditions: string[] }[]} entries - picked entries.
     * @returns {string} CSS text.
     */
    const buildHoverCss = (entries) => {
      const groups = new Map()
      for (const { selector, conditions } of entries) {
        const key = conditions.join(' and ')
        let lines = groups.get(key)
        if (!lines) { lines = []; groups.set(key, lines) }
        lines.push(`html[data-dsh-elwire] ${selector}{text-shadow:var(--el-glow-max)}`)
        lines.push(`html[data-dsh-elwire] ${selector} :is(svg,img){filter:drop-shadow(0 0 5px color-mix(in srgb, var(--el-bloom) 70%, transparent))}`)
      }
      let css = ''
      for (const [condition, lines] of groups) {
        css += condition === '' ? lines.join('') : `@media ${condition}{${lines.join('')}}`
      }
      return css
    }

    /* ────────────────────────────── runtime ────────────────────────────── */

    /**
     * Mount the skin and its settings row.
     * @param ctx - owning Cordis context.
     */
    function apply(ctx) {
      const theme = ctx.get('theme')
      const slots = ctx.get('slots')
      const locale = ctx.get('locale')

      let enabled = readEnabled()
      let palette = readPalette()
      let flood = readFlood()
      let scanlines = readScanlines()
      let scanlineLevel = readScanlineLevel()
      let scanlineMotion = readScanlineMotion()
      /** Disposer of the live token-override layer, if any. */
      let layerDispose = null
      /** True while a layer registration is in flight, to absorb the echo. */
      let layerPending = false
      /** True when this plugin added body[data-ds-dark-theme] itself. */
      let forcedDark = false
      let applying = false

      const listeners = new Set()
      // One stable snapshot object: useSyncExternalStore re-renders by identity,
      // and the row reads every control from the same value.
      let snapshot = { enabled, palette, flood, scanlines, scanlineLevel, scanlineMotion }
      const notify = () => {
        snapshot = { enabled, palette, flood, scanlines, scanlineLevel, scanlineMotion }
        for (const listener of [...listeners]) {
          try { listener() } catch { /* one broken subscriber must not stop the rest */ }
        }
      }
      const rowStore = {
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        get() { return snapshot },
        setEnabled(next) {
          const value = Boolean(next)
          if (value === enabled) return
          enabled = value
          writeEnabled(value)
          applyState()
          notify()
        },
        setPalette(next) {
          if (next === palette || !(next in PALETTES)) return
          palette = next
          writePalette(next)
          refreshLayer()
          notify()
        },
        setFlood(next) {
          const value = Boolean(next)
          if (value === flood) return
          flood = value
          writeFlood(value)
          applyState()
          notify()
        },
        setScanlines(next) {
          const value = Boolean(next)
          if (value === scanlines) return
          scanlines = value
          writeScanlines(value)
          applyState()
          notify()
        },
        setScanlineLevel(next) {
          if (!SCAN_LEVELS.includes(next) || next === scanlineLevel) return
          scanlineLevel = next
          writeScanlineLevel(next)
          applyState()
          notify()
        },
        setScanlineMotion(next) {
          const value = Boolean(next)
          if (value === scanlineMotion) return
          scanlineMotion = value
          writeScanlineMotion(value)
          applyState()
          notify()
        },
      }

      const resolvedDark = () => {
        try { return theme.getTheme().active.colorScheme === 'dark' } catch { return false }
      }

      /**
       * Keep the host's dark branch selected while the skin is on: several
       * host components pick element-level constants from the palette
       * attribute rather than from tokens, so a light preference would paint
       * light cards on this warm-black canvas.
       */
      const syncBodyScheme = () => {
        const body = document.body
        if (!body) return
        if (enabled) {
          if (!body.hasAttribute('data-ds-dark-theme')) {
            body.setAttribute('data-ds-dark-theme', '')
            forcedDark = true
          }
        } else if (forcedDark) {
          if (!resolvedDark()) body.removeAttribute('data-ds-dark-theme')
          forcedDark = false
        }
      }

      const ensureLayer = () => {
        if (layerDispose || layerPending || !theme) return
        layerPending = true
        try {
          layerDispose = theme.overrideTokens(ID, buildTokens(palette))
        } catch (error) {
          console.error(`[${ID}] could not register the token layer`, error)
        } finally {
          layerPending = false
        }
      }

      const dropLayer = () => {
        if (!layerDispose) return
        const dispose = layerDispose
        layerDispose = null
        try { dispose() } catch { /* already gone */ }
      }

      /**
       * Re-register the layer with the current palette. Re-registering under the
       * same source replaces the whole layer atomically, so there is no moment
       * where the host palette shows through between the two states.
       */
      const refreshLayer = () => {
        if (!enabled || !theme) return
        try {
          layerDispose = theme.overrideTokens(ID, buildTokens(palette))
        } catch (error) {
          console.error(`[${ID}] could not refresh the token layer`, error)
        }
      }

      /** Project the on/off choice onto the document. Idempotent. */
      function applyState() {
        if (typeof document === 'undefined' || applying) return
        applying = true
        try {
          const root = document.documentElement
          if (enabled) {
            root.setAttribute(ATTR, '')
            if (flood) root.setAttribute(FLOOD_ATTR, '')
            else root.removeAttribute(FLOOD_ATTR)
            root.setAttribute(SCAN_ATTR, scanlines ? scanlineLevel : 'off')
            if (scanlines && scanlineMotion) root.setAttribute(SCAN_MOTION_ATTR, '')
            else root.removeAttribute(SCAN_MOTION_ATTR)
            ensureLayer()
          } else {
            root.removeAttribute(ATTR)
            root.removeAttribute(FLOOD_ATTR)
            root.removeAttribute(SCAN_ATTR)
            root.removeAttribute(SCAN_MOTION_ATTR)
            dropLayer()
          }
          syncBodyScheme()
        } finally {
          applying = false
        }
      }

      // 1. Root attribute + token layer, retracted wholesale on disposal.
      ctx.effect(() => {
        const root = document.documentElement
        const previousAttr = root.getAttribute(ATTR)
        const previousFlood = root.getAttribute(FLOOD_ATTR)
        const previousScan = root.getAttribute(SCAN_ATTR)
        const previousScanMotion = root.getAttribute(SCAN_MOTION_ATTR)
        applyState()
        return () => {
          if (previousAttr === null) root.removeAttribute(ATTR)
          else root.setAttribute(ATTR, previousAttr)
          if (previousFlood === null) root.removeAttribute(FLOOD_ATTR)
          else root.setAttribute(FLOOD_ATTR, previousFlood)
          if (previousScan === null) root.removeAttribute(SCAN_ATTR)
          else root.setAttribute(SCAN_ATTR, previousScan)
          if (previousScanMotion === null) root.removeAttribute(SCAN_MOTION_ATTR)
          else root.setAttribute(SCAN_MOTION_ATTR, previousScanMotion)
          dropLayer()
          if (forcedDark) {
            if (!resolvedDark()) document.body?.removeAttribute('data-ds-dark-theme')
            forcedDark = false
          }
        }
      }, `${ID}: root scope and token layer`)

      // 2. Owned stylesheet. Re-injection after an apply refresh keeps the
      //    content current instead of stacking a second element. Head is
      //    checked because a synchronous effect can run before the document
      //    head exists during an early boot, and a throw here would leave the
      //    entry unactivated.
      ctx.effect(() => {
        if (typeof document === 'undefined' || document.head === null) return
        const selector = `style[data-plugin-css="${ID}/elwire.css"]`
        const existing = document.querySelector(selector)
        if (existing) {
          existing.textContent = CSS
          return () => { existing.remove() }
        }
        const style = document.createElement('style')
        style.dataset.plugin = ID
        style.dataset.pluginCss = `${ID}/elwire.css`
        style.textContent = CSS
        document.head.appendChild(style)
        return () => { style.remove() }
      }, `${ID}: stylesheet`)

      // 3. Follow host palette changes: the dark branch may have been retracted
      //    by the presenter, and the active theme may have switched underneath.
      ctx.effect(() => ctx.on('theme/change', () => { applyState() }), `${ID}: theme change`)

      // 4. Copy for the row, in both baseline locales.
      if (locale) {
        ctx.effect(() => {
          const disposers = []
          for (const [id, dict] of [['zh-CN', ZH], ['zh', ZH], ['en-US', EN], ['en', EN]]) {
            try { disposers.push(locale.register(NS, id, dict)) } catch { /* already registered */ }
          }
          return () => { for (const dispose of disposers) { try { dispose() } catch { /* gone */ } } }
        }, `${ID}: locale`)
      }

      // 5. The settings page in Settings → EL wire theme (last section).
      if (slots) {
        const t = (key) => readDict(locale)[key] ?? key
        const noopSubscribe = () => () => {}
        const localeSubscribe = locale && typeof locale.subscribe === 'function'
          ? (onChange) => locale.subscribe(onChange)
          : noopSubscribe
        const localeRevision = locale && typeof locale.getSnapshot === 'function'
          ? () => { try { return locale.getSnapshot().revision } catch { return 0 } }
          : () => 0

        /**
         * One local switch control. The host's primitives are off-limits to
         * plugins, so the markup and behaviour are copied from them: a button
         * with role="switch" and aria-checked. Geometry is flex-based, so the
         * knob is centred by layout instead of hand-tuned offsets.
         * @param {{ checked: boolean, label: string, onChange: () => void, small?: boolean, disabled?: boolean }} props
         * @returns the switch element.
         */
        function Switch({ checked, label, onChange, small = false, disabled = false }) {
          const width = small ? 32 : 40
          const height = small ? 18 : 22
          const knob = small ? 12 : 16
          const travel = width - knob - 6
          return h('button', {
            type: 'button',
            role: 'switch',
            'aria-checked': checked,
            'aria-label': label,
            title: label,
            disabled,
            onClick: onChange,
            style: {
              display: 'inline-flex',
              alignItems: 'center',
              boxSizing: 'border-box',
              width: `${width}px`,
              height: `${height}px`,
              padding: '2px',
              flex: 'none',
              borderRadius: '999px',
              border: '1px solid var(--dsw-alias-border-l3)',
              background: checked ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-bg-layer-2)',
              cursor: disabled ? 'default' : 'pointer',
              opacity: disabled ? 0.5 : 1,
              transition: 'background-color 120ms linear',
            },
          },
          h('span', {
            'aria-hidden': true,
            style: {
              width: `${knob}px`,
              height: `${knob}px`,
              flex: 'none',
              borderRadius: '999px',
              background: checked ? 'var(--dsw-alias-label-on-color)' : 'var(--dsw-alias-label-tertiary)',
              transform: checked ? `translateX(${travel}px)` : 'none',
              transition: 'transform 120ms linear, background-color 120ms linear',
            },
          }))
        }

        /** One settings row: label and description on the left, control on the right. */
        function Row({ title, description, children, muted = false }) {
          return h('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              padding: '14px 0',
              borderBottom: '1px solid var(--dsw-alias-border-l2)',
              opacity: muted ? 0.55 : 1,
            },
          },
          h('div', { style: { minWidth: 0 } },
            h('div', {
              style: { fontSize: '14px', fontWeight: 600, color: 'var(--dsw-alias-label-primary)' },
            }, title),
            h('div', {
              style: {
                marginTop: '2px',
                fontSize: '12px',
                lineHeight: 1.5,
                color: 'var(--dsw-alias-label-secondary)',
              },
            }, description)),
          h('div', {
            style: { flex: 'none', display: 'flex', alignItems: 'center', gap: '8px' },
          }, children))
        }

        /** Small caption above a group of rows. */
        function Caption({ children }) {
          return h('div', {
            style: {
              margin: '20px 0 2px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.02em',
              color: 'var(--dsw-alias-label-secondary)',
            },
          }, children)
        }

        function ElwireSettings() {
          const state = React.useSyncExternalStore(rowStore.subscribe, rowStore.get, rowStore.get)
          // Re-render when the active locale changes; the revision is the key.
          React.useSyncExternalStore(localeSubscribe, localeRevision, localeRevision)
          const on = state.enabled
          const paletteControl = h('div', {
            role: 'group',
            'aria-label': t('palette.label'),
            style: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
          },
          ...PALETTE_IDS.map((id) => {
            const colors = PALETTES[id]
            const selected = state.palette === id
            return h('button', {
              key: id,
              type: 'button',
              'aria-pressed': selected,
              disabled: !on,
              onClick: () => rowStore.setPalette(id),
              style: {
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 10px',
                borderRadius: '2px',
                border: selected
                  ? '1px solid var(--dsw-alias-brand-primary)'
                  : '1px solid var(--dsw-alias-border-l2)',
                background: colors.bg,
                color: colors.text,
                font: 'inherit',
                fontSize: '12px',
                lineHeight: '18px',
                cursor: on ? 'pointer' : 'default',
              },
            },
            h('span', {
              'aria-hidden': true,
              style: {
                width: '10px',
                height: '10px',
                flex: 'none',
                background: colors.text,
                boxShadow: `0 0 4px ${colors.bloom}`,
              },
            }),
            t(`palette.${id}`))
          }))

          return h('div', {
            style: { padding: '8px 0 32px', maxWidth: '760px' },
          },
          h('h2', {
            style: { margin: 0, fontSize: '18px', fontWeight: 600, color: 'var(--dsw-alias-label-primary)' },
          }, t('title')),
          h('p', {
            style: {
              margin: '6px 0 0',
              fontSize: '13px',
              lineHeight: 1.6,
              color: 'var(--dsw-alias-label-secondary)',
            },
          }, t('page.description')),
          h(Caption, null, t('group.theme')),
          h(Row, { title: t('enabled'), description: t('enabled.description') },
            h(Switch, {
              checked: on,
              label: t('enabled'),
              onChange: () => rowStore.setEnabled(!on),
            })),
          h(Row, {
            title: t('palette.label'),
            description: t('palette.description'),
            muted: !on,
          }, paletteControl),
          h(Caption, null, t('group.glow')),
          h(Row, { title: t('flood'), description: t('flood.description'), muted: !on },
            h(Switch, {
              checked: state.flood,
              label: t('flood'),
              disabled: !on,
              onChange: () => rowStore.setFlood(!state.flood),
            })),
          h(Caption, null, t('group.screen')),
          h(Row, { title: t('scanlines'), description: t('scanlines.description'), muted: !on },
            h(Switch, {
              checked: state.scanlines,
              label: t('scanlines'),
              disabled: !on,
              onChange: () => rowStore.setScanlines(!state.scanlines),
            })),
          h(Row, {
            title: t('scanline.level'),
            description: t('scanline.level.description'),
            muted: !on || !state.scanlines,
          },
          h('div', {
            role: 'group',
            'aria-label': t('scanline.level'),
            style: { display: 'flex', gap: '6px' },
          },
          ...SCAN_LEVELS.map((level) => {
            const selected = state.scanlineLevel === level
            const disabled = !on || !state.scanlines
            return h('button', {
              key: level,
              type: 'button',
              'aria-pressed': selected,
              disabled,
              onClick: () => rowStore.setScanlineLevel(level),
              style: {
                padding: '4px 10px',
                borderRadius: '2px',
                border: selected
                  ? '1px solid var(--dsw-alias-brand-primary)'
                  : '1px solid var(--dsw-alias-border-l2)',
                background: selected ? 'var(--dsw-alias-interactive-bg-active)' : 'transparent',
                color: selected ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
                font: 'inherit',
                fontSize: '12px',
                lineHeight: '18px',
                cursor: disabled ? 'default' : 'pointer',
              },
            }, t(`scanline.${level}`))
          }))),
          h(Row, {
            title: t('scanline.motion'),
            description: t('scanline.motion.description'),
            muted: !on || !state.scanlines,
          },
          h(Switch, {
            checked: state.scanlineMotion,
            label: t('scanline.motion'),
            disabled: !on || !state.scanlines,
            onChange: () => rowStore.setScanlineMotion(!state.scanlineMotion),
          })))
        }

        // A duplicate registration would throw out of apply, so the failure is
        // contained here: a missing page is a degraded skin, an unactivated
        // entry is a failed boot. The label is a thunk, so the nav text follows
        // the active locale without re-registering.
        ctx.effect(() => {
          try {
            return slots.inject('settings.section', () => slots.register({
              name: 'settings.section',
              id: 'elwire',
              order: 1000,
              label: () => t('title'),
            }, ElwireSettings))
          } catch (error) {
            console.warn(`[${ID}] could not register the settings page`, error)
            return () => {}
          }
        }, `${ID}: settings page`)
      }

      // 6. Hover glow. The host already defines hover feedback for roughly three
      //    hundred selectors; mirroring them keeps this package free of build
      //    hashes. The sheet is rebuilt when a stylesheet arrives, because the
      //    host injects one per lazily loaded bundle.
      ctx.effect(() => {
        if (typeof document === 'undefined' || document.head === null) return
        const style = document.createElement('style')
        style.dataset.plugin = ID
        style.dataset.pluginCss = `${ID}/hover.css`
        document.head.appendChild(style)

        let frame = 0
        const collect = () => {
          const raw = []
          const visit = (rules, conditions) => {
            for (const rule of rules) {
              if (typeof rule.selectorText === 'string' && rule.selectorText.includes(':hover')) {
                raw.push({ selectorText: rule.selectorText, conditions })
              }
              const nested = rule.cssRules
              if (!nested) continue
              const condition = typeof rule.conditionText === 'string' && rule.conditionText !== ''
                ? rule.conditionText
                : null
              visit(nested, condition === null ? conditions : conditions.concat(condition))
            }
          }
          const sheets = [...document.styleSheets, ...(document.adoptedStyleSheets ?? [])]
          for (const sheet of sheets) {
            if (sheet.ownerNode instanceof HTMLElement && sheet.ownerNode.dataset.plugin === ID) continue
            try { visit(sheet.cssRules, []) } catch { /* not readable: cross-origin or not a style sheet */ }
          }
          return raw
        }
        const rebuild = () => {
          frame = 0
          try {
            const css = buildHoverCss(pickHoverSelectors(collect()))
            if (style.textContent !== css) style.textContent = css
          } catch (error) {
            console.warn(`[${ID}] hover scan failed`, error)
          }
        }
        const schedule = () => {
          if (frame) return
          frame = requestAnimationFrame(rebuild)
        }
        const observer = new MutationObserver((records) => {
          const added = records.some((record) => [...record.addedNodes].some((node) => node.nodeType === 1 && (node.tagName === 'STYLE' || node.querySelector?.('style') !== null)))
          if (added) schedule()
        })
        observer.observe(document.head, { childList: true, subtree: true })
        schedule()
        return () => {
          observer.disconnect()
          if (frame) cancelAnimationFrame(frame)
          style.remove()
        }
      }, `${ID}: hover glow`)
    }

    /* ──────────────────────────── local state ──────────────────────────── */

    const readEnabled = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored === null ? true : stored === '1'
      } catch {
        return true
      }
    }

    const writeEnabled = (value) => {
      try { localStorage.setItem(STORAGE_KEY, value ? '1' : '0') } catch { /* storage may be blocked */ }
    }

    const readPalette = () => {
      try {
        const stored = localStorage.getItem(PALETTE_KEY)
        return stored !== null && stored in PALETTES ? stored : DEFAULT_PALETTE
      } catch {
        return DEFAULT_PALETTE
      }
    }

    const writePalette = (value) => {
      try { localStorage.setItem(PALETTE_KEY, value) } catch { /* storage may be blocked */ }
    }

    const readFlood = () => {
      try { return localStorage.getItem(FLOOD_KEY) === '1' } catch { return false }
    }

    const writeFlood = (value) => {
      try { localStorage.setItem(FLOOD_KEY, value ? '1' : '0') } catch { /* storage may be blocked */ }
    }

    const readScanlines = () => {
      try {
        const stored = localStorage.getItem(SCAN_KEY)
        return stored === null ? DEFAULT_SCANLINES : stored === '1'
      } catch {
        return DEFAULT_SCANLINES
      }
    }

    const writeScanlines = (value) => {
      try { localStorage.setItem(SCAN_KEY, value ? '1' : '0') } catch { /* storage may be blocked */ }
    }

    const readScanlineLevel = () => {
      try {
        const stored = localStorage.getItem(SCAN_LEVEL_KEY)
        return SCAN_LEVELS.includes(stored) ? stored : DEFAULT_SCAN_LEVEL
      } catch {
        return DEFAULT_SCAN_LEVEL
      }
    }

    const writeScanlineLevel = (value) => {
      try { localStorage.setItem(SCAN_LEVEL_KEY, value) } catch { /* storage may be blocked */ }
    }

    const readScanlineMotion = () => {
      try { return localStorage.getItem(SCAN_MOTION_KEY) === '1' } catch { return false }
    }

    const writeScanlineMotion = (value) => {
      try { localStorage.setItem(SCAN_MOTION_KEY, value ? '1' : '0') } catch { /* storage may be blocked */ }
    }

    // Exposed for tests and inspection only; the loader reads inject/apply.
    return {
      inject: ['theme'], apply, buildTokens, CSS, PALETTES, PALETTE_IDS, DEFAULT_PALETTE,
      STORAGE_KEY, PALETTE_KEY, FLOOD_KEY, SCAN_KEY, SCAN_LEVEL_KEY, SCAN_MOTION_KEY,
      ATTR, FLOOD_ATTR, SCAN_ATTR, SCAN_MOTION_ATTR, SCAN_LEVELS, DEFAULT_SCAN_LEVEL, DEFAULT_SCANLINES,
      hover: { pickHoverSelectors, buildHoverCss, HOVER_CAP },
    }
  },
})
