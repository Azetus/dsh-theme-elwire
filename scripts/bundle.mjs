/**
 * Pack the plugin bundle into ./bundles.
 *
 * `npm pack` is the source of truth for what ships: it honours the manifest's
 * `files` whitelist, so the tarball holds exactly the runtime files, the
 * locales, the detail document and the icon — never tests or this script.
 *
 * Run through `npm run bundle`, or directly with `node scripts/bundle.mjs`.
 */
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const outDir = join(root, 'bundles')
const PREFIX = 'dsh-theme-elwire-'

mkdirSync(outDir, { recursive: true })

// Keep one tarball per run: drop earlier snapshots of this package.
for (const name of readdirSync(outDir)) {
  if (name.startsWith(PREFIX) && name.endsWith('.tgz')) rmSync(join(outDir, name), { force: true })
}

// Prefer the npm CLI that is running this script: `npm_execpath` is the
// npm-cli.js entry, so Node can execute it directly on every platform without
// a shell (a .cmd shim cannot be spawned without one on Windows).
const args = ['pack', '--pack-destination', outDir, '--json']
const npmExecPath = process.env.npm_execpath
const result = npmExecPath
  ? spawnSync(process.execPath, [npmExecPath, ...args], { cwd: root, encoding: 'utf8' })
  : spawnSync('npm', args, { cwd: root, encoding: 'utf8', shell: process.platform === 'win32' })

if (result.error) {
  console.error(`bundle: could not run npm pack — ${result.error.message}`)
  process.exit(1)
}
if (result.status !== 0) {
  process.stderr.write(result.stderr ?? '')
  process.stdout.write(result.stdout ?? '')
  process.exit(result.status ?? 1)
}

const report = result.stdout.trim()

/**
 * npm prints the pack report as JSON, but the shape is version dependent: an
 * array in npm 9/10, an object keyed by package name in npm 11, sometimes
 * preceded by progress lines. Find the first offset that parses cleanly.
 * @param {string} text - captured stdout.
 * @returns {unknown} parsed report, or undefined.
 */
function parsePack(text) {
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]
    if (char !== '{' && char !== '[') continue
    try {
      return JSON.parse(text.slice(index))
    } catch {
      continue
    }
  }
  return undefined
}

const parsed = parsePack(report)
const packed = Array.isArray(parsed)
  ? parsed.at(-1)
  : parsed && typeof parsed === 'object'
    ? (parsed.filename ? parsed : Object.values(parsed)[0])
    : undefined

if (!packed?.filename) {
  console.error('bundle: npm pack returned no filename')
  process.stdout.write(result.stdout ?? '')
  process.exit(1)
}

const kib = (packed.size / 1024).toFixed(1)
console.log(`bundled ${packed.filename} — ${packed.entryCount} files, ${kib} KiB`)
console.log(join(outDir, packed.filename))
