// После `next build`: собирает out/sw.js — service worker со списком файлов, которые нужны без интернета.
// Все 10 000 страниц не кладем: карточки офлайн рисует справочник из accounts.json.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'out')
const DOMAINS = ['credit', 'islamic', 'business', 'budget']
const PAGES = ['', 'accounts', ...DOMAINS.map((d) => `accounts/${d}`), 'quiz', 'settings', 'entries']

const filesIn = (dir, recursive = false) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive })
        .map((name) => join(dir, name))
        .filter((path) => statSync(path).isFile())
    : []

const pageFiles = PAGES.flatMap((page) => filesIn(join(out, page))).filter(
  (path) => path.endsWith(`${sep}index.html`) || (path.endsWith('.txt') && !path.endsWith('robots.txt')),
)
const files = [
  ...new Set([
    ...pageFiles,
    ...filesIn(join(out, '_next/static'), true),
    ...filesIn(join(out, 'fonts')).filter((path) => path.endsWith('.woff2')),
    ...filesIn(join(out, 'icons')),
    join(out, 'data/accounts.json'),
  ]),
].sort()

const hash = createHash('sha256')
for (const path of files) hash.update(relative(out, path)).update(readFileSync(path))
const version = hash.digest('hex').slice(0, 12)
const urls = files.map((path) => `/${relative(out, path).split(sep).join('/')}`.replace(/\/index\.html$/, '/'))

const template = readFileSync(join(root, 'scripts/sw-template.js'), 'utf8')
writeFileSync(
  join(out, 'sw.js'),
  template.replace("'__VERSION__'", JSON.stringify(version)).replace('[/* __FILES__ */]', JSON.stringify(urls)),
)

const size = files.reduce((sum, path) => sum + statSync(path).size, 0)
console.log(`sw.js: ${files.length} файлов для офлайна, ${(size / 1e6).toFixed(1)} МБ, версия ${version}`)
