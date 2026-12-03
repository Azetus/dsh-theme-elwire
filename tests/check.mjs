import assert from 'node:assert/strict'

/* A minimal browser stub: the client bundle only touches `window.__ModuleLoader__`
   at import time, so the factory can be captured and exercised headlessly. */
globalThis.window = {
  __ModuleLoader__: {
    load(definition) { globalThis.__elwireDefinition = definition },
  },
}

await import('../client.js')

const definition = globalThis.__elwireDefinition
assert.ok(definition, 'client.js must register itself with the module loader')
assert.equal(definition.id, 'dsh-theme-elwire')

const reactStub = {
  createElement: () => null,
  useSyncExternalStore: (_subscribe, read) => read(),
}
const api = definition.factory((name) => (name === 'react' ? reactStub : {}))
assert.equal(typeof api.apply, 'function', 'factory must expose apply')
assert.deepEqual(api.inject, ['theme'], 'only the theme service is a hard dependency')
assert.equal(typeof api.buildTokens, 'function')

const tokens = api.buildTokens()
const names = Object.keys(tokens)
assert.ok(names.length >= 90, `expected a broad token map, got ${names.length}`)

/* Every token must be a { light, dark } pair of identical strings: the skin is
   always dark, and overrideTokens throws on a bare string. */
for (const [name, pair] of Object.entries(tokens)) {
  assert.equal(typeof pair, 'object', `${name} must be a pair`)
  assert.equal(typeof pair.light, 'string', `${name}.light must be a string`)
  assert.equal(typeof pair.dark, 'string', `${name}.dark must be a string`)
  assert.equal(pair.light, pair.dark, `${name} must not differ between schemes`)
  assert.ok(!/undefined|object Object|NaN/u.test(pair.light), `${name} has a malformed value: ${pair.light}`)
  assert.match(name, /^--(?:dsw|el)-[a-z0-9-]+$/u, `${name} must be a --dsw-* or --el-* custom property`)
}

/* The tokens the host marks as required at the override boundary. */
for (const required of [
  '--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-overlay', '--dsw-alias-border-l1', '--dsw-alias-border-l2',
  '--dsw-alias-brand-primary', '--dsw-alias-label-primary', '--dsw-alias-label-secondary',
  '--dsw-alias-state-error-primary', '--dsw-alias-state-idle-primary',
  '--dsw-alias-state-success-primary', '--dsw-alias-state-warn-primary',
  '--dsw-specific-sidebar-fill',
]) {
  assert.ok(tokens[required], `missing required token ${required}`)
}

/* Both palettes carry the full, identical key set, and the gold one really is
   the reference "original colour". */
const paletteIds = api.PALETTE_IDS
assert.deepEqual([...paletteIds].sort(), ['amber', 'gold'], 'two palettes are expected')
for (const id of paletteIds) {
  const set = api.buildTokens(id)
  assert.deepEqual(Object.keys(set).sort(), [...names].sort(), `${id} palette changes the key set`)
}
assert.equal(api.buildTokens('gold')['--dsw-alias-label-primary'].dark, '#FFE76A')
assert.equal(api.buildTokens('unknown')['--dsw-alias-label-primary'].dark, tokens['--dsw-alias-label-primary'].dark)
assert.ok(tokens['--el-glow-strong'], 'the glow must follow the palette')

/* Contrast: the interface lives on these three surfaces, in every palette. */
const channel = (value) => {
  const n = parseInt(value.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const luminance = (value) => {
  const [r, g, b] = channel(value).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
const readable = (fg, bg) => contrast(tokens[fg].dark, tokens[bg].dark)

for (const id of paletteIds) {
  const set = api.buildTokens(id)
  for (const fg of ['--dsw-alias-label-primary', '--dsw-alias-label-secondary']) {
    for (const bg of ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2']) {
      const ratio = contrast(set[fg].dark, set[bg].dark)
      const floor = fg === '--dsw-alias-label-primary' ? 4.5 : 3
      assert.ok(ratio >= floor, `${id}: ${fg} on ${bg} is only ${ratio.toFixed(2)}:1 (needs ${floor})`)
    }
  }
}

/* The stylesheet is fully scoped: nothing may apply without the root attribute. */
const css = api.CSS
assert.ok(css.includes('html[data-dsh-elwire]'), 'stylesheet must be scoped by the root attribute')
assert.equal((css.match(/\{/gu) ?? []).length, (css.match(/\}/gu) ?? []).length, 'unbalanced braces')
/* Split a selector list on top-level commas only: `:is(a, b)` must stay one
   selector, or a scoped rule would look unscoped. */
const splitSelectors = (text) => {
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

/* Keyframe bodies (`from`/`to`) are not selectors: strip them before the
   scope audit, or they read as unscoped rules. */
const styleRules = css.replace(/@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/gu, '')

const unscoped = styleRules
  .split('}')
  .map((block) => block.split('{')[0].trim())
  .filter((selector) => selector && !selector.startsWith('@media') && !selector.startsWith('/*'))
  .filter((selector) => !splitSelectors(selector).every((part) => part.startsWith('html[data-dsh-elwire]')))
assert.deepEqual(unscoped, [], `unscoped selectors: ${unscoped.join(' | ')}`)

/* The opt-in global glow is its own variable and its own root attribute. */
assert.ok(tokens['--el-glow-flood'], 'the flood glow must be a token')
assert.equal(typeof api.FLOOD_ATTR, 'string')
assert.ok(css.includes(`[${api.FLOOD_ATTR}]`), 'the stylesheet must key the flood on its attribute')
assert.ok(css.includes('var(--el-glow-flood)'), 'the flood rule must use its own glow')

/* The scanline overlay is on by default and keyed on its own root attribute. */
assert.equal(typeof api.SCAN_ATTR, 'string')
assert.equal(typeof api.SCAN_KEY, 'string')
assert.ok(css.includes(`[${api.SCAN_ATTR}="off"]`), 'the overlay must honour the scanline attribute')
assert.ok(css.includes('body::after'), 'the overlay itself must exist')

/* Intensity levels and the drift switch are keyed on their own attributes. */
assert.deepEqual([...api.SCAN_LEVELS], ['low', 'mid', 'high'])
assert.equal(api.DEFAULT_SCAN_LEVEL, 'mid')
assert.equal(api.DEFAULT_SCANLINES, false, 'screen artifacts are opt-in: EL panels do not scan')
assert.equal(typeof api.SCAN_MOTION_ATTR, 'string')
assert.ok(css.includes(`[${api.SCAN_ATTR}="high"]`), 'the stylesheet must carry the intensity levels')
assert.ok(css.includes(`[${api.SCAN_MOTION_ATTR}]`), 'the stylesheet must key the drift on its attribute')
assert.ok(css.includes('@keyframes elw-scan-sweep'), 'the sweep keyframes must exist')

/* The flood halo scales with the font size, and dim text tiers rise under it. */
assert.ok(tokens['--el-glow-flood'].dark.includes('0.21em'), 'the flood must scale with the font size')
assert.ok(css.includes('--dsw-alias-label-caption: var(--el-muted)'), 'flood must raise the dim text tiers')

/* The four decoration targets are host markup anchors; keep them pinned so a
   future edit cannot silently drop one of them. */
for (const anchor of ['_brandMark', '_railMark', '_sidebarCol', '_crumbCurrent', 'data-conversation-tabs', '[role="tab"]']) {
  assert.ok(css.includes(anchor), `stylesheet lost the ${anchor} anchor`)
}

/* Fonts are explicitly out of scope for this skin. */
assert.ok(!/font-family/iu.test(css), 'the skin must not set a font family')
for (const name of names) assert.ok(!/^--dsh-font/iu.test(name), 'the skin must not touch --dsh-font-* tokens')

/* Hover glow: mirror the host's hover selectors, drop page-wide ones, cap the
   set, and never reach for !important. */
const { pickHoverSelectors, buildHoverCss, HOVER_CAP } = api.hover
const picked = pickHoverSelectors([
  { selectorText: '.a:hover' },
  { selectorText: '.b:hover, .c:hover' },
  { selectorText: '.e' },
  { selectorText: '*:hover' },
  { selectorText: ':root:hover' },
  { selectorText: 'body:hover' },
  { selectorText: 'html:hover' },
])
assert.deepEqual(picked.map((entry) => entry.selector), ['.a:hover', '.b:hover', '.c:hover'])

const hoverCss = buildHoverCss(picked)
assert.ok(hoverCss.includes('html[data-dsh-elwire] .a:hover{text-shadow:var(--el-glow-max)}'))
assert.ok(hoverCss.includes('html[data-dsh-elwire] .a:hover :is(svg,img){filter:drop-shadow('))
assert.ok(!hoverCss.includes('*:hover'))
assert.ok(!/!important/u.test(hoverCss))

const mediaCss = buildHoverCss([{ selector: '.m:hover', conditions: ['(hover: hover)'] }])
assert.ok(mediaCss.startsWith('@media (hover: hover){'), mediaCss)

const many = Array.from({ length: HOVER_CAP + 60 }, (_, index) => ({ selectorText: `.h${index}:hover` }))
assert.equal(pickHoverSelectors(many).length, HOVER_CAP)

console.log(`ok — ${names.length} tokens × ${paletteIds.length} palettes, contrast ${readable('--dsw-alias-label-primary', '--dsw-alias-bg-base').toFixed(2)}:1, stylesheet ${css.length} bytes, hover cap ${HOVER_CAP}`)
